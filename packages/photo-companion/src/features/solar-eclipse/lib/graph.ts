import { GRAPH_CONFIG } from "../config";

import type { EclipseGraphPoint } from "~/entities/eclipse";

export function isEclipseGraphPointOutside(point: EclipseGraphPoint, radius: number): boolean {
	return (
		Math.abs(point.x) - radius > GRAPH_CONFIG.viewAzimuthRadius ||
		Math.abs(point.y) - radius > GRAPH_CONFIG.viewAltitudeRadius
	);
}
