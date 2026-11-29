import type {
	BridgeEventName,
	City,
	LightsEventName
} from "types";

import type { MoonEventName } from "~/entities/moon/types";
import type { SunEventName } from "~/entities/sun/types";
import type { ROUTE_PRIMARY_LABEL } from "~/features/navigation";
import type { TranslationLanguage } from "~/features/translation";

export type UserLang = TranslationLanguage;

/**
 * Events:
 *
 * `key` is an event group name.
 *
 *  `value` is:
 *  1. Empty array — all events are allowed for this group;
 *  2. `null` — all events are forbidden for this group;
 *  3. Non-empty array — the forbidden events are listed.
 */
export interface SettingsStore {
	city: City;
	events_bridges_spb: Nullish<BridgeEventName[]>;
	events_lights: Nullish<LightsEventName[]>;
	events_moon: Nullish<MoonEventName[]>;
	events_sun: Nullish<SunEventName[]>;
	language: UserLang;
	latitude: number;
	longitude: number;
	tabs: ROUTE_PRIMARY_LABEL[];
}

export interface CitySettingsPreset extends Pick<SettingsStore, "city" | "latitude" | "longitude"> {
	tabs: ROUTE_PRIMARY_LABEL[];
}

export interface SettingsMock<Keys extends keyof SettingsStore = "latitude" | "longitude"> {
	useSettings: () => { settings: Pick<SettingsStore, Keys> };
}
