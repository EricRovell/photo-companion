import { isServer } from "@solidjs/web";
import { createEffect, createMemo, createSignal, untrack } from "solid-js";
import { cubicInOut } from "utils/easing";
import { clamp } from "utils/math";
import { isNullable } from "utils/validators";

import type { LunarEclipseState, Observer, SolarEclipseState } from "moon-sun-calc";
import type { Accessor } from "solid-js";

import { createMediaQuery } from "~/shared/primitives";
import { linear } from "~/shared/primitives/tweened";

import type { EclipseGraphPoint, EclipseGraphState } from "../types";

const TRACK_HALF_SPAN = 12 * 60 * 60 * 1000;
const TRACK_SEGMENTS = 96;
const TRACK_STEP = 2 * TRACK_HALF_SPAN / TRACK_SEGMENTS;

type EclipseState = LunarEclipseState | SolarEclipseState;
type TrackPoints = readonly EclipseGraphPoint[];

interface EclipseTrack {
	peak: number;
	points: TrackPoints;
}

interface EclipseFrame<State> extends EclipseGraphState<State> {
	instant: number;
	trackIndex: number;
}

interface Options<State> {
	event: Accessor<{ peak: { time: Date } } | null>;
	getState: (input: { instant: number; observer: Observer }) => State;
	instant: Accessor<number>;
	observer: Accessor<Observer>;
}

function getMoonPoint(state: EclipseState): EclipseGraphPoint {
	return {
		x: state.moon.offset.azimuth,
		y: -state.moon.offset.altitude
	};
}

function createFrame<State extends EclipseState>(
	instant: number,
	state: State,
	track: EclipseTrack | null
): EclipseFrame<State> {
	return {
		instant,
		moon: {
			radius: state.moon.angularRadius,
			...getMoonPoint(state)
		},
		state,
		track: track?.points ?? null,
		trackIndex: isNullable(track) ? 0 : clamp((instant - track.peak + TRACK_HALF_SPAN) / TRACK_STEP, 0, TRACK_SEGMENTS)
	};
}

function interpolatePoint(from: EclipseGraphPoint, to: EclipseGraphPoint, progress: number): EclipseGraphPoint {
	return {
		x: linear(from.x, to.x, progress),
		y: linear(from.y, to.y, progress)
	};
}

function getTrackPoint(points: TrackPoints, index: number): EclipseGraphPoint {
	const start = Math.floor(index);
	const end = Math.min(start + 1, points.length - 1);

	return interpolatePoint(points[start], points[end], index - start);
}

function morphFrame<State>(
	from: EclipseFrame<State>,
	to: EclipseFrame<State>,
	fromTrack: TrackPoints,
	toTrack: TrackPoints,
	progress: number
): EclipseFrame<State> {
	const track = toTrack.map((point, index) => interpolatePoint(fromTrack[index], point, progress));
	const trackIndex = linear(from.trackIndex, to.trackIndex, progress);
	const point = getTrackPoint(track, trackIndex);
	const fromPoint = getTrackPoint(fromTrack, from.trackIndex);
	const toPoint = getTrackPoint(toTrack, to.trackIndex);

	// Carry the offsets from the sampled path so the Moon starts and ends at its exact calculated position.
	return {
		...to,
		moon: {
			radius: linear(from.moon.radius, to.moon.radius, progress),
			x: point.x + linear(from.moon.x - fromPoint.x, to.moon.x - toPoint.x, progress),
			y: point.y + linear(from.moon.y - fromPoint.y, to.moon.y - toPoint.y, progress)
		},
		track,
		trackIndex
	};
}

export function createEclipseState<State extends EclipseState>(options: Options<State>) {
	const state = createMemo(() => options.getState({
		instant: options.instant(),
		observer: options.observer()
	}));

	const track = createMemo(() => {
		const event = options.event();

		if (isNullable(event)) {
			return null;
		}

		const peak = event.peak.time.getTime();
		const observer = options.observer();
		const points = Array.from({ length: TRACK_SEGMENTS + 1 }, (_, index) => getMoonPoint(options.getState({
			instant: peak - TRACK_HALF_SPAN + index * TRACK_STEP,
			observer
		})));

		return {
			peak,
			points
		};
	});

	const target = createMemo(() => createFrame(options.instant(), state(), track()));

	if (isServer) {
		return {
			graph: target,
			state
		};
	}

	const prefersReducedMotion = createMediaQuery("(prefers-reduced-motion: reduce)");
	const [ graph, setGraph ] = createSignal(untrack(target));

	createEffect(() => [ target(), prefersReducedMotion() ] as const, ([ to, reducedMotion ]) => {
		const from = untrack(graph);
		const fromTrack = from.track;
		const toTrack = to.track;

		if (reducedMotion || from === to || isNullable(fromTrack) || isNullable(toTrack)) {
			setGraph(to);

			return;
		}

		const activeTrack = untrack(track);
		const observer = untrack(options.observer);
		const start = performance.now();
		let frameId: number;

		const tick = (time: number) => {
			const progress = clamp((time - start) / 450, 0, 1);

			if (progress === 1) {
				setGraph(to);

				return;
			}

			const position = cubicInOut(progress);

			if (fromTrack === toTrack) {
				const instant = linear(from.instant, to.instant, position);
				const state = options.getState({
					instant,
					observer
				});
				setGraph(createFrame(instant, state, activeTrack));
			} else {
				setGraph(morphFrame(from, to, fromTrack, toTrack, position));
			}

			frameId = requestAnimationFrame(tick);
		};

		frameId = requestAnimationFrame(tick);

		return () => cancelAnimationFrame(frameId);
	}, { defer: true });

	return {
		graph,
		state
	};
}
