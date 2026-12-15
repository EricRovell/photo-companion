import { render } from "@solidjs/testing-library";
import { describe, expect, it, vi } from "vitest";

import type { LunarEclipseState } from "moon-sun-calc";

import { LunarEclipseGraph } from "../lunar-eclipse-graph";

vi.mock(import("~/features/translation"));

const STATE: LunarEclipseState = {
	moon: {
		altitude: 30,
		angularRadius: 0.25,
		apparentAltitude: 30,
		azimuth: 180,
		offset: {
			altitude: 0.1,
			azimuth: -0.2
		}
	},
	penumbralMagnitude: 1,
	phase: "PARTIAL",
	separation: 0.8,
	shadow: {
		altitude: 30,
		apparentAltitude: 30,
		azimuth: 180,
		penumbraAngularRadius: 1.3,
		umbraAngularRadius: 0.75
	},
	umbralCoverage: 0.25,
	umbralMagnitude: 0.25
};

const GRAPH = {
	moon: {
		radius: STATE.moon.angularRadius,
		x: STATE.moon.offset.azimuth,
		y: -STATE.moon.offset.altitude
	},
	state: STATE,
	track: null
};

describe("LunarEclipseGraph", () => {
	it("uses unique gradient and Moon clip identifiers for every graph", () => {
		const view = render(() => (
			<>
				<LunarEclipseGraph graph={GRAPH} />
				<LunarEclipseGraph graph={GRAPH} />
			</>
		));
		const gradientIds = [ ...view.container.querySelectorAll("radialGradient") ]
			.map(element => element.id);
		const clipIds = [ ...view.container.querySelectorAll("clipPath") ]
			.map(element => element.id);

		expect(gradientIds).toHaveLength(2);
		expect(new Set(gradientIds).size).toBe(2);
		expect(clipIds).toHaveLength(2);
		expect(new Set(clipIds).size).toBe(2);
		expect(view.container.querySelectorAll("[clip-path]")).toHaveLength(2);
	});
});
