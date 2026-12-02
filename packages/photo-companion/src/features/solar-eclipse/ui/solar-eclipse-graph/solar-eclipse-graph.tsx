import { createMemo } from "solid-js";
import { isNullable } from "utils/validators";

import { EclipseGraphFrame, EclipseTrack } from "~/entities/eclipse";
import { useTranslation } from "~/features/translation";

import { GRAPH_CONFIG } from "../../config";
import {
	getEclipseGraphPoint,
	getSolarEclipseTrack,
	isEclipseGraphPointOutside
} from "../../lib";

import type { SolarEclipseGraphProps } from "../../model";

import styles from "./solar-eclipse-graph.module.css";

export function SolarEclipseGraph(props: SolarEclipseGraphProps) {
	const { format, t } = useTranslation();
	const moonPoint = createMemo(() => getEclipseGraphPoint(props.state));
	const moonOutside = createMemo(() => isEclipseGraphPointOutside(
		moonPoint(),
		props.state.moon.angularRadius
	));

	const track = createMemo(() => isNullable(props.event)
		? null
		: getSolarEclipseTrack(props.event, props.latitude, props.longitude));

	const description = () => moonOutside()
		? format().message(t().SOLAR_ECLIPSE.GRAPH_DESCRIPTION_WITH_NOTE, {
			description: t().SOLAR_ECLIPSE.GRAPH_DESCRIPTION,
			note: t().SOLAR_ECLIPSE.MOON_OUTSIDE_VIEW
		})
		: t().SOLAR_ECLIPSE.GRAPH_DESCRIPTION;

	return (
		<EclipseGraphFrame
			altitudeTicks={GRAPH_CONFIG.altitudeTicks}
			azimuthTicks={GRAPH_CONFIG.azimuthTicks}
			centerAltitude={props.state.sun.altitude}
			description={description()}
			horizonLabel={t().ECLIPSE.HORIZON}
			majorTickInterval={GRAPH_CONFIG.majorTickInterval}
			title={t().SOLAR_ECLIPSE.GRAPH_TITLE}
			viewAltitudeRadius={GRAPH_CONFIG.viewAltitudeRadius}
			viewAzimuthRadius={GRAPH_CONFIG.viewAzimuthRadius}
		>
			<EclipseTrack path={track()} />

			<circle
				aria-hidden="true"
				class={styles.sun}
				cx="0"
				cy="0"
				r={props.state.sun.angularRadius}
			/>
			<circle
				aria-hidden="true"
				class={styles.moon}
				cx={moonPoint().x}
				cy={moonPoint().y}
				data-eclipse-moon={moonOutside() ? undefined : ""}
				data-visible={moonOutside() ? undefined : ""}
				r={props.state.moon.angularRadius}
			/>
		</EclipseGraphFrame>
	);
}
