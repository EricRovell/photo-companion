import { createEffect, createMemo } from "solid-js";
import {
	dateFormatter,
	dateShortFormatter,
	dateTimeFormatter,
	dayFormatter,
	degreesFormatter,
	kilometersFormatter,
	listFormatter,
	metersFormatter,
	minutesFormatter,
	monthYearFormatter,
	percentFormatter,
	timeDurationFormatter,
	timeFormatter,
	timeShortDurationFormatter,
	timeShortFormatter,
	utcWeekdayFormatter,
	utcWeekdayShortFormatter
} from "utils/formatters";
import { isNullable } from "utils/validators";

import type { Accessor } from "solid-js";

import { formatMessage } from "./lib/format-message";

const TRANSLATIONS = {
	"en": () => import("./consts/translation.en"),
	"ru": () => import("./consts/translation.ru")
};

export type TranslationLanguage = keyof typeof TRANSLATIONS;

export function createTranslationState(lang: Accessor<TranslationLanguage>) {
	const t = createMemo(async () => {
		const dict = await TRANSLATIONS[lang()]();

		return dict.t;
	});

	const format = createMemo(() => ({
		date: dateFormatter(lang()),
		dateShort: dateShortFormatter(lang()),
		datetime: dateTimeFormatter(lang()),
		days: dayFormatter(lang()),
		degrees: degreesFormatter(lang()),
		kilometers: kilometersFormatter(lang()),
		list: listFormatter(lang()),
		message: formatMessage,
		meters: metersFormatter(lang()),
		minutes: minutesFormatter(lang()),
		monthYear: monthYearFormatter(lang()),
		percent: percentFormatter(lang()),
		time: timeFormatter(lang()),
		timeDuration: timeDurationFormatter(lang()),
		timeShort: timeShortFormatter(lang()),
		timeShortDuration: timeShortDurationFormatter(lang()),
		utcWeekday: utcWeekdayFormatter(lang()),
		utcWeekdayShort: utcWeekdayShortFormatter(lang())
	}));

	createEffect(lang, (language) => {
		if (!isNullable(globalThis.window)) {
			document.documentElement.setAttribute("lang", language);
		}
	});

	return {
		format,
		lang,
		t
	};
}
