import { createMemo } from "solid-js";

import { EclipseGraphFrame, EclipseTrack } from "~/entities/eclipse";
import { useTranslation } from "~/features/translation";

import { GRAPH_CONFIG } from "../../config";
import { isEclipseGraphPointOutside } from "../../lib";

import type { SolarEclipseGraphProps } from "../../types";

import styles from "./solar-eclipse-graph.module.css";

export function SolarEclipseGraph(props: SolarEclipseGraphProps) {
	const { format, t } = useTranslation();
	const moon = () => props.graph.moon;
	const sun = () => props.graph.state.sun;

	const moonOutside = createMemo(() => isEclipseGraphPointOutside(moon(), moon().radius));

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
			centerAltitude={sun().altitude}
			description={description()}
			horizonLabel={t().ECLIPSE.HORIZON}
			majorTickInterval={GRAPH_CONFIG.majorTickInterval}
			title={t().SOLAR_ECLIPSE.GRAPH_TITLE}
			viewAltitudeRadius={GRAPH_CONFIG.viewAltitudeRadius}
			viewAzimuthRadius={GRAPH_CONFIG.viewAzimuthRadius}
		>
			<EclipseTrack points={props.graph.track} />

			<circle
				aria-hidden="true"
				class={styles.sun}
				cx="0"
				cy="0"
				r={sun().angularRadius}
			/>
			<circle
				aria-hidden="true"
				class={styles.moon}
				cx={moon().x}
				cy={moon().y}
				data-eclipse-moon={moonOutside() ? undefined : ""}
				data-visible={moonOutside() ? undefined : ""}
				r={moon().radius}
			/>
		</EclipseGraphFrame>
	);
}
