import { createMemo } from "solid-js";
import { isNullable, isWithinRange } from "utils/validators";

import type { Observer } from "moon-sun-calc";
import type { Accessor } from "solid-js";

interface Options<Event> {
	findEvent: (input: { instant: number; margin: number; observer: Observer }) => Event | null;
	getContactTimes: (event: Event) => readonly [Date, Date];
	instant: Accessor<number>;
	margin: number;
	observer: Accessor<Observer>;
}

export function createNearbyEclipse<Event>(options: Options<Event>) {
	const match = createMemo<{ event: Event; observer: Observer } | null>(previous => {
		const instant = options.instant();
		const observer = options.observer();
		const { margin } = options;

		if (previous?.observer === observer) {
			const [ begin, end ] = options.getContactTimes(previous.event);

			if (isWithinRange(instant, begin.getTime() - margin, end.getTime() + margin)) {
				return previous;
			}
		}

		const event = options.findEvent({
			instant,
			margin,
			observer
		});

		return isNullable(event) ? null : {
			event,
			observer
		};
	});

	return () => match()?.event ?? null;
}
