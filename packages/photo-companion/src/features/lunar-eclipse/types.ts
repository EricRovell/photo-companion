import type {
	LocalLunarEclipse,
	LunarEclipseContact,
	LunarEclipseState
} from "moon-sun-calc";

import type { EclipseContactPosition, EclipseGraphState } from "~/entities/eclipse";

export interface LunarEclipseContactProps {
	code?: string;
	contact: LunarEclipseContact;
	label: string;
	position: EclipseContactPosition;
}

export interface LunarEclipseDetailsProps {
	event: LocalLunarEclipse | null;
	state: LunarEclipseState;
}

export interface LunarEclipseGraphProps {
	graph: EclipseGraphState<LunarEclipseState>;
}

export type LunarEclipseDirection = "next" | "previous";
