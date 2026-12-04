import type {
	LocalSolarEclipse,
	SolarEclipseContact,
	SolarEclipseState
} from "moon-sun-calc";

import type { EclipseGraphState } from "~/entities/eclipse";

export interface SolarEclipseContactProps {
	contact: SolarEclipseContact;
	label: string;
	position: SolarEclipseContactPosition;
}

export interface SolarEclipseDetailsProps {
	event: LocalSolarEclipse | null;
	obscuration: number;
}

export interface SolarEclipseGraphProps {
	graph: EclipseGraphState<SolarEclipseState>;
}

export interface SolarEclipseNavigationProps {
	onNext: () => void;
	onPrevious: () => void;
}

export type SolarEclipseDirection = "next" | "previous";
export type SolarEclipseContactPosition = "begin" | "end" | "peak";
