import {
	findNextLocalSolarEclipse,
	findPreviousLocalSolarEclipse,
	getNearbyLocalSolarEclipse,
	getSolarEclipseState
} from "moon-sun-calc";
import { createMemo } from "solid-js";
import { isNullable } from "utils/validators";

import { createEclipseState, createNearbyEclipse } from "~/entities/eclipse";
import { useDatetime } from "~/features/datetime-query";
import { useSettings } from "~/features/settings";

import { ECLIPSE_CONTEXT_MARGIN } from "../config";

import type { SolarEclipseDirection } from "../types";

export function useSolarEclipse() {
	const { getTimestamp, setDatetimeQuery } = useDatetime();
	const { settings } = useSettings();

	const observer = createMemo(() => ({
		latitude: settings.latitude,
		longitude: settings.longitude
	}));

	const event = createNearbyEclipse({
		findEvent: getNearbyLocalSolarEclipse,
		getContactTimes: event => [ event.partialBegin.time, event.partialEnd.time ],
		instant: getTimestamp,
		margin: ECLIPSE_CONTEXT_MARGIN,
		observer
	});

	const { graph, state } = createEclipseState({
		event,
		getState: getSolarEclipseState,
		instant: getTimestamp,
		observer
	});

	const navigate = (direction: SolarEclipseDirection) => {
		const input = {
			instant: getTimestamp(),
			observer: observer(),
			visibleOnly: true
		};

		const target = direction === "next"
			? findNextLocalSolarEclipse(input)
			: findPreviousLocalSolarEclipse(input);

		if (!isNullable(target)) {
			setDatetimeQuery(target.peak.time);
		}
	};

	return {
		event,
		graph,
		navigate,
		state
	};
}
