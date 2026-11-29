import { Sun } from "~/entities/sun";

import type { EventComponent, SunEvent } from "../types";
import type { SunEventName } from "~/entities/sun/types";
import type { MessageFormatter, Translation } from "~/features/translation";

export function sunEventComponent(
	event: SunEvent,
	t: Translation,
	messageFormatter: MessageFormatter
): EventComponent<{ event: SunEventName }> {
	let message: Undefinable<string> = undefined;

	switch (event.name) {
		case "SUNRISE_START":
		case "SUNRISE_END":
		case "SUNSET_START":
		case "SUNSET_END":
			message = messageFormatter(t.TIMELINE_EVENT.SUN_DESCRIPTION, {
				azimuth: event.data.azimuth,
				event: t.SUN_TIMES[`${event.name}_TITLE`]
			});
			break;
		case "BLUE_HOUR_START_DAWN":
		case "BLUE_HOUR_END_DAWN":
		case "SOLAR_NOON":
		case "GOLDEN_HOUR_END_DUSK":
		case "BLUE_HOUR_END_DUSK":
			break;
		case "ASTRONOMICAL_DAWN":
		case "ASTRONOMICAL_DUSK":
		case "BLUE_HOUR_START_DUSK":
		case "CIVIL_DAWN":
		case "CIVIL_DUSK":
		case "GOLDEN_HOUR_END_DAWN":
		case "GOLDEN_HOUR_START_DAWN":
		case "GOLDEN_HOUR_START_DUSK":
		case "NADIR":
		case "NAUTICAL_DAWN":
		case "NAUTICAL_DUSK":
		default:
			message = t.SUN_TIMES[`${event.name}_TITLE`];
	}

	return {
		component: Sun,
		message,
		props: {
			event: event.name
		},
		title: t.SUN_TIMES[event.name],
		type: "sun"
	};
}
