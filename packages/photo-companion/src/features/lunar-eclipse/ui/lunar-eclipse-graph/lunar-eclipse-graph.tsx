import { createUniqueId } from "solid-js";

import { EclipseGraphFrame, EclipseTrack } from "~/entities/eclipse";
import { useTranslation } from "~/features/translation";

import { GRAPH_CONFIG } from "../../config";

import type { LunarEclipseGraphProps } from "../../types";

import styles from "./lunar-eclipse-graph.module.css";

export function LunarEclipseGraph(props: LunarEclipseGraphProps) {
	const { t } = useTranslation();

	const gradientId = createUniqueId();
	const moonClipId = createUniqueId();
	const moon = () => props.graph.moon;
	const shadow = () => props.graph.state.shadow;

	return (
		<EclipseGraphFrame
			altitudeTicks={GRAPH_CONFIG.altitudeTicks}
			azimuthTicks={GRAPH_CONFIG.azimuthTicks}
			centerAltitude={shadow().altitude}
			description={t().LUNAR_ECLIPSE.GRAPH_DESCRIPTION}
			horizonLabel={t().ECLIPSE.HORIZON}
			majorTickInterval={GRAPH_CONFIG.majorTickInterval}
			title={t().LUNAR_ECLIPSE.GRAPH_TITLE}
			viewAltitudeRadius={GRAPH_CONFIG.viewAltitudeRadius}
			viewAzimuthRadius={GRAPH_CONFIG.viewAzimuthRadius}
		>
			<defs>
				<radialGradient id={gradientId}>
					<stop class={styles["penumbra-inner"]} offset="0%" />
					<stop class={styles["penumbra-middle"]} offset="65%" />
					<stop class={styles["penumbra-outer"]} offset="100%" />
				</radialGradient>
				<clipPath id={moonClipId}>
					<circle
						cx={moon().x}
						cy={moon().y}
						r={moon().radius}
					/>
				</clipPath>
			</defs>

			<circle
				aria-hidden="true"
				class={styles.penumbra}
				fill={`url(#${gradientId})`}
				r={shadow().penumbraAngularRadius}
			/>
			<circle
				aria-hidden="true"
				class={styles.umbra}
				r={shadow().umbraAngularRadius}
			/>
			<EclipseTrack points={props.graph.track} />
			<circle
				aria-hidden="true"
				class={styles.moon}
				cx={moon().x}
				cy={moon().y}
				data-eclipse-moon
				r={moon().radius}
			/>
			<g aria-hidden="true" clip-path={`url(#${moonClipId})`}>
				<circle
					fill={`url(#${gradientId})`}
					r={shadow().penumbraAngularRadius}
				/>
				<circle
					class={styles["umbra-coverage"]}
					r={shadow().umbraAngularRadius}
				/>
			</g>
			<circle
				aria-hidden="true"
				class={styles["moon-outline"]}
				cx={moon().x}
				cy={moon().y}
				r={moon().radius}
			/>
		</EclipseGraphFrame>
	);
}
