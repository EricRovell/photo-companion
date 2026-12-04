export interface EclipseGraphPoint {
	x: number;
	y: number;
}

export interface EclipseGraphState<State> {
	moon: { radius: number } & EclipseGraphPoint;
	state: State;
	track: null | readonly EclipseGraphPoint[];
}
