import {
	findNextLocalLunarEclipse,
	findPreviousLocalLunarEclipse,
	getLunarEclipseState,
	getNearbyLocalLunarEclipse
} from "moon-sun-calc";
import { createMemo } from "solid-js";
import { isNullable } from "utils/validators";

import { createEclipseState, createNearbyEclipse } from "~/entities/eclipse";
import { useDatetime } from "~/features/datetime-query";
import { useSettings } from "~/features/settings";

import { ECLIPSE_CONTEXT_MARGIN } from "../config";

import type { LunarEclipseDirection } from "../types";

export function useLunarEclipse() {
	const { getTimestamp, setDatetimeQuery } = useDatetime();
	const { settings } = useSettings();

	const observer = createMemo(() => ({
		latitude: settings.latitude,
		longitude: settings.longitude
	}));

	const event = createNearbyEclipse({
		findEvent: getNearbyLocalLunarEclipse,
		getContactTimes: event => [ event.penumbralBegin.time, event.penumbralEnd.time ],
		instant: getTimestamp,
		margin: ECLIPSE_CONTEXT_MARGIN,
		observer
	});

	const { graph, state } = createEclipseState({
		event,
		getState: getLunarEclipseState,
		instant: getTimestamp,
		observer
	});

	const navigate = (direction: LunarEclipseDirection) => {
		const input = {
			instant: getTimestamp(),
			observer: observer(),
			visibleOnly: true
		};

		const target = direction === "next"
			? findNextLocalLunarEclipse(input)
			: findPreviousLocalLunarEclipse(input);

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
