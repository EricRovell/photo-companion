import { getEclipseContactLinkTime } from "~/entities/eclipse";

import type { SolarEclipseContactPosition } from "../types";

export function getSolarEclipseContactLinkTime(
	time: Date,
	position: SolarEclipseContactPosition
): Date {
	return getEclipseContactLinkTime(time, position);
}
