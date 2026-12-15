import { cleanup, fireEvent, render, waitFor, within } from "@solidjs/testing-library";
import { getLunarEclipseState, getSolarEclipseState } from "moon-sun-calc";
import { flush } from "solid-js";
import { afterEach, assert, expect, test, vi } from "vitest";

import { SETTINGS_DEFAULT } from "~/features/settings";
import { ROUTES } from "~/shared/consts";

import { App } from "../app";

const DALLAS = {
	latitude: 32.7767,
	longitude: -96.797
};

afterEach(() => {
	cleanup();

	vi.restoreAllMocks();
	vi.unstubAllGlobals();

	Reflect.deleteProperty(HTMLDialogElement.prototype, "close");
	Reflect.deleteProperty(HTMLDialogElement.prototype, "showModal");
	localStorage.clear();
});

function renderApp(
	pathname: string = ROUTES.ROOT,
	settings: Partial<typeof SETTINGS_DEFAULT> = {},
	query: Record<string, string> = {},
	{ reducedMotion = true } = {}
) {
	localStorage.setItem("settings", "4");
	localStorage.setItem("settings:4", JSON.stringify({
		...SETTINGS_DEFAULT,
		language: "en",
		...settings
	}));

	const search = new URLSearchParams({
		datetime: "2026-06-21T12:00:00",
		...query
	});
	history.replaceState(null, "", `${pathname}?${search}`);

	vi.spyOn(window, "scrollTo").mockReturnValue(undefined);
	vi.stubGlobal("matchMedia", vi.fn((query: string) => Object.assign(new EventTarget(), {
		matches: query !== "(prefers-reduced-motion: reduce)" || reducedMotion
	})));

	Object.defineProperty(HTMLDialogElement.prototype, "close", {
		configurable: true,
		value(this: HTMLDialogElement) { this.removeAttribute("open"); }
	});

	Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
		configurable: true,
		value(this: HTMLDialogElement) { this.setAttribute("open", ""); }
	});

	const errors = vi.spyOn(console, "error");
	const warnings = vi.spyOn(console, "warn");

	return {
		errors,
		warnings,
		...render(() => <App />)
	};
}

function mockAnimationFrames() {
	const frames = new Map<number, FrameRequestCallback>();
	const now = vi.spyOn(performance, "now").mockReturnValue(0);
	let frameId = 0;

	vi.spyOn(window, "requestAnimationFrame").mockImplementation(callback => {
		frames.set(++frameId, callback);

		return frameId;
	});
	vi.spyOn(window, "cancelAnimationFrame").mockImplementation(id => {
		frames.delete(id);
	});

	return (time: number) => {
		now.mockReturnValue(time);
		const pendingFrames = Array.from(frames.values());
		frames.clear();
		flush(() => pendingFrames.forEach(callback => callback(time)));
	};
}

test("redirects home and navigates to the Sun and Moon pages", async () => {
	const view = renderApp();

	await waitFor(() => {
		expect(location.pathname).toBe(ROUTES.NOW);
		expect(view.container.querySelector("main")).toHaveTextContent("Sun");
	});

	const navigation = within(view.getAllByRole("navigation")[0]);

	for (const [ label, pathname ] of [ [ "Sun", ROUTES.SUN ], [ "Moon", ROUTES.MOON ] ]) {
		fireEvent.click(navigation.getByRole("link", { name: `The ${label}` }));

		await waitFor(() => {
			expect(location.pathname).toBe(pathname);
			expect(view.container.querySelector("main")).toHaveTextContent(label);
		});
	}

	expect(view.errors).not.toHaveBeenCalled();
	expect(view.warnings).not.toHaveBeenCalled();
});

test.each([
	{
		datetime: "2024-04-08T17:00:00",
		getState: getSolarEclipseState,
		metric: "Current obscuration",
		outsideWindow: "2024-04-08T04:00:00",
		pathname: ROUTES.SUN
	},
	{
		datetime: "2025-03-14T03:00:00",
		getState: getLunarEclipseState,
		metric: "Current phase",
		outsideWindow: "2025-03-14T23:00:00",
		pathname: ROUTES.MOON
	}
])("moves the Moon along the existing eclipse track on $pathname", async ({
	datetime,
	getState,
	metric,
	outsideWindow,
	pathname
}) => {
	const advanceFrame = mockAnimationFrames();
	const view = renderApp(pathname, {
		city: "OTHER",
		...DALLAS
	}, { datetime }, { reducedMotion: false });
	const timeline = await view.findByRole("list", { name: "Eclipse timeline" });
	const getTrack = () => view.container.querySelector("[data-eclipse-track]");
	const track = getTrack();
	const moon = view.container.querySelector("[data-eclipse-moon]");
	const peak = timeline.querySelector<HTMLAnchorElement>("[data-peak] a");
	const metricValue = () => view.getByText(metric).nextElementSibling?.textContent;
	const initialMetricValue = metricValue();

	assert.isNotNull(moon);
	assert.isNotNull(peak);
	assert.isNotNull(track);
	const initialPath = track.getAttribute("d");
	const peakSearch = peak.search;
	const query = new URLSearchParams(peakSearch);
	const initialTime = Date.parse(datetime);
	const peakTime = Date.parse(query.get("datetime") ?? "");
	const getMoonPoint = () => [ Number(moon.getAttribute("cx")), Number(moon.getAttribute("cy")) ];
	const getPointAt = (instant: number, location = DALLAS) => {
		const { altitude, azimuth } = getState({
			instant,
			observer: location
		}).moon.offset;

		return [ azimuth, -altitude ];
	};

	expect(peakSearch).not.toBe(location.search);
	expect(getMoonPoint()).toStrictEqual(getPointAt(initialTime));

	fireEvent.click(peak);

	await waitFor(() => expect(location.search).toBe(peakSearch));
	expect(metricValue()).not.toBe(initialMetricValue);
	expect(track).toBeInTheDocument();
	expect(getMoonPoint()).toStrictEqual(getPointAt(initialTime));

	advanceFrame(225);
	expect(getMoonPoint()).toStrictEqual(getPointAt((initialTime + peakTime) / 2));
	expect(track).toHaveAttribute("d", initialPath);

	advanceFrame(450);
	expect(getMoonPoint()).toStrictEqual(getPointAt(peakTime));
	expect(track).toBeInTheDocument();
	expect(track).toHaveAttribute("d", initialPath);

	const updateQuery = () => {
		history.replaceState(history.state, "", `${pathname}?${query}`);
		fireEvent.popState(window);
	};

	const newLocation = {
		latitude: 40.7128,
		longitude: -74.006
	};

	query.set("latitude", newLocation.latitude.toString());
	query.set("longitude", newLocation.longitude.toString());
	updateQuery();
	await waitFor(() => expect(JSON.parse(localStorage.getItem("settings:4") ?? "null")).toMatchObject(newLocation));
	expect(getMoonPoint()).toStrictEqual(getPointAt(peakTime));
	advanceFrame(900);
	expect(getMoonPoint()).toStrictEqual(getPointAt(peakTime, newLocation));
	expect(track).toBeInTheDocument();
	expect(track).not.toHaveAttribute("d", initialPath);

	query.set("datetime", outsideWindow);
	updateQuery();
	await waitFor(() => expect(getTrack()).not.toBeInTheDocument());
	expect(getMoonPoint()).toStrictEqual(getPointAt(Date.parse(outsideWindow), newLocation));
});

test.each([
	{
		// Dallas has visible eclipses in January 2028 and January 2029, keeping all three searches under a year.
		datetime: "2028-01-26T14:06:00",
		getState: getSolarEclipseState,
		pathname: ROUTES.SUN
	},
	{
		datetime: "2025-03-14T07:10:00",
		getState: getLunarEclipseState,
		pathname: ROUTES.MOON
	}
])("moves the Moon as the track morphs to the next eclipse on $pathname", async ({ datetime, getState, pathname }) => {
	const advanceFrame = mockAnimationFrames();
	const view = renderApp(pathname, {
		city: "OTHER",
		...DALLAS
	}, { datetime }, { reducedMotion: false });
	await view.findByRole("list", { name: "Eclipse timeline" });
	const track = view.container.querySelector("[data-eclipse-track]");
	const moon = view.container.querySelector("[data-eclipse-moon]");
	assert.isNotNull(track);
	assert.isNotNull(moon);

	const getFirstX = () => Number(track.getAttribute("d")?.split(" ")[1]);
	const getMoon = () => ({
		radius: Number(moon.getAttribute("r")),
		x: Number(moon.getAttribute("cx")),
		y: Number(moon.getAttribute("cy"))
	});
	const initialMoon = getMoon();
	const initialX = getFirstX();
	const initialSearch = location.search;
	const next = view.getByRole("button", { name: /^Next (visible )?eclipse$/ });
	fireEvent.click(next);

	await waitFor(() => expect(location.search).not.toBe(initialSearch));
	const nextSearch = location.search;
	expect(track).toBeInTheDocument();
	expect(getFirstX()).toBe(initialX);
	expect(getMoon()).toStrictEqual(initialMoon);

	advanceFrame(225);
	const midwayMoon = getMoon();
	const midwayX = getFirstX();
	const segments = (track.getAttribute("d") ?? "").split(" L ");
	const peakIndex = Math.floor(segments.length / 2);
	const [ x, y ] = segments[peakIndex].split(" ").map(Number);
	const [ nextX, nextY ] = segments[peakIndex + 1].split(" ").map(Number);
	const dx = nextX - x;
	const dy = nextY - y;
	const distanceToTrack = Math.abs(dx * (midwayMoon.y - y) - dy * (midwayMoon.x - x)) / Math.hypot(dx, dy);

	advanceFrame(450);
	const finalMoon = getMoon();
	const finalX = getFirstX();
	const targetMoon = getState({
		instant: Date.parse(new URLSearchParams(location.search).get("datetime") ?? ""),
		observer: DALLAS
	}).moon;
	expect(track).toBeInTheDocument();
	expect(midwayX).not.toBe(initialX);
	expect(midwayX).not.toBe(finalX);
	expect(midwayX).toBeCloseTo((initialX + finalX) / 2);
	expect(distanceToTrack).toBeLessThan(0.005);
	expect([ midwayMoon.x, midwayMoon.y ]).not.toStrictEqual([ initialMoon.x, initialMoon.y ]);
	expect([ midwayMoon.x, midwayMoon.y ]).not.toStrictEqual([ finalMoon.x, finalMoon.y ]);
	expect(midwayMoon.radius).toBeCloseTo((initialMoon.radius + finalMoon.radius) / 2);
	expect(finalMoon).toStrictEqual({
		radius: targetMoon.angularRadius,
		x: targetMoon.offset.azimuth,
		y: -targetMoon.offset.altitude
	});

	fireEvent.click(view.getByRole("button", { name: /^Previous (visible )?eclipse$/ }));
	await waitFor(() => expect(location.search).not.toBe(nextSearch));
	advanceFrame(675);
	const reversingMoon = getMoon();
	const reversingX = getFirstX();
	const previousSearch = location.search;

	fireEvent.click(next);
	await waitFor(() => expect(location.search).not.toBe(previousSearch));
	expect(getMoon()).toStrictEqual(reversingMoon);
	expect(getFirstX()).toBe(reversingX);
});

test("tracks scroll direction when the CSS query is unavailable", async () => {
	vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(1600);
	vi.spyOn(document.documentElement, "clientHeight", "get").mockReturnValue(600);
	vi.stubGlobal("scrollY", 0);

	const view = renderApp(ROUTES.NOT_FOUND);
	await view.findByRole("link", { name: "Go Home" });

	const scrollTo = (scrollY: number) => {
		vi.stubGlobal("scrollY", scrollY);
		fireEvent.scroll(window);
	};

	scrollTo(150);
	expect(document.body).toHaveAttribute("data-scrolled-down");
	scrollTo(90);
	expect(document.body).not.toHaveAttribute("data-scrolled-down");

	scrollTo(1000);
	scrollTo(1040);
	scrollTo(1000);
	expect(document.body).toHaveAttribute("data-scrolled-down");
	scrollTo(0);
	expect(document.body).not.toHaveAttribute("data-scrolled-down");

	scrollTo(150);
	view.unmount();
	scrollTo(200);
	expect(document.body).not.toHaveAttribute("data-scrolled-down");
});

test("saves the selected city and renders the chosen language", async () => {
	const view = renderApp(ROUTES.NOT_FOUND);
	const [ settingsLink ] = await view.findAllByRole("link", { name: "Settings" });

	fireEvent.click(settingsLink);

	const save = await view.findByRole("button", { name: "Save" });
	expect(location.pathname).toBe(ROUTES.SETTINGS);

	flush(() => fireEvent.click(view.getByLabelText("Moscow, Russia")));
	flush(() => fireEvent.click(save));

	expect(JSON.parse(localStorage.getItem("settings:4") ?? "null")).toHaveProperty("city", "MOSCOW");

	flush(() => fireEvent.click(view.getByLabelText("Русский")));
	fireEvent.click(save);

	const russianSave = await view.findByRole("button", { name: "Сохранить" });
	expect(document.documentElement.lang).toBe("ru");

	flush(() => fireEvent.click(view.getByLabelText("English")));
	fireEvent.click(russianSave);

	await view.findByRole("button", { name: "Save" });
	expect(document.documentElement.lang).toBe("en");

	expect(view.errors).not.toHaveBeenCalled();
	expect(view.warnings).not.toHaveBeenCalled();
});

test("loads translated Markdown from the navigation drawer", async () => {
	const view = renderApp(ROUTES.NOT_FOUND);
	await view.findByRole("link", { name: "Go Home" });

	flush(() => fireEvent.click(view.getByRole("button", { name: "Menu" })));
	const drawer = within(await view.findByRole("dialog"));
	flush(() => fireEvent.click(drawer.getByRole("link", { name: "FAQ" })));

	await waitFor(() => expect(location.pathname).toBe(ROUTES.ABOUT), { timeout: 3000 });
	const article = await view.findByRole("article", undefined, { timeout: 3000 });
	expect(article).toHaveTextContent(/photograph/i);

	expect(view.errors).not.toHaveBeenCalled();
	expect(view.warnings).not.toHaveBeenCalled();
});

test("opens City Lights with valid query coordinates when saved coordinates are invalid", async () => {
	const view = renderApp(ROUTES.LIGHTS, {
		city: "OTHER",
		latitude: 91,
		longitude: 181
	}, {
		latitude: "51.5072",
		longitude: "-0.1276"
	});

	await view.findByRole("img", { name: /City lights, noon to noon/ });
	expect(location.pathname).toBe(ROUTES.LIGHTS);
	expect(JSON.parse(localStorage.getItem("settings:4") ?? "null")).toMatchObject({
		latitude: 51.5072,
		longitude: -0.1276
	});
	expect(view.errors).not.toHaveBeenCalled();
	expect(view.warnings).not.toHaveBeenCalled();
});

test.each([
	{
		pathname: ROUTES.BRIDGES,
		settings: { city: "MOSCOW" }
	},
	{
		pathname: ROUTES.LIGHTS,
		settings: {
			city: "OTHER",
			latitude: 91,
			longitude: 181
		}
	}
] as const)("redirects unsupported $pathname visits to the 404 page", async ({ pathname, settings }) => {
	const view = renderApp(pathname, settings);

	await waitFor(() => expect(location.pathname).toBe(ROUTES.NOT_FOUND));
	await waitFor(() => expect(view.getByRole("link", { name: "Go Home" })).toBeInTheDocument());

	expect(view.container.querySelector("main")).toHaveTextContent("Unfortunately, such page does not exist...");
	expect(view.errors).not.toHaveBeenCalled();
	expect(view.warnings).not.toHaveBeenCalled();
});
