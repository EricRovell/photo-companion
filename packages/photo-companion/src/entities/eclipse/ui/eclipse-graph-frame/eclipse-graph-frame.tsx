import { createMemo, createUniqueId, For, Show } from "solid-js";

import type { JSX } from "@solidjs/web";

import type { EclipseGraphPoint } from "../../types";

import styles from "./eclipse-graph-frame.module.css";

interface EclipseGraphFrameProps {
	altitudeTicks: readonly number[];
	azimuthTicks: readonly number[];
	centerAltitude: number;
	children: JSX.Element;
	description: string;
	horizonLabel: string;
	majorTickInterval: number;
	title: string;
	viewAltitudeRadius: number;
	viewAzimuthRadius: number;
}

export function EclipseGraphFrame(props: EclipseGraphFrameProps) {
	const titleId = createUniqueId();
	const descriptionId = createUniqueId();

	const viewBox = createMemo(() => [
		-props.viewAzimuthRadius,
		-props.viewAltitudeRadius,
		2 * props.viewAzimuthRadius,
		2 * props.viewAltitudeRadius
	].join(" "));

	const horizonVisible = createMemo(() => Math.abs(props.centerAltitude) <= props.viewAltitudeRadius);
	const horizonTranslation = createMemo(() => 50 * props.centerAltitude / props.viewAltitudeRadius);
	const labelInset = () => props.viewAltitudeRadius * 0.08;
	const horizonLabelY = () => Math.max(-labelInset(), -props.viewAltitudeRadius + 4 * labelInset() - props.centerAltitude);
	const isMajorTick = (tick: number) => tick % props.majorTickInterval === 0;

	return (
		<svg
			aria-labelledby={`${titleId} ${descriptionId}`}
			class={styles.graph}
			role="img"
			style={{
				"--eclipse-glow-size": `${props.viewAltitudeRadius * 0.06}px`,
				"--eclipse-label-size": `${props.viewAltitudeRadius * 0.09}px`
			}}
			viewBox={viewBox()}
		>
			<title id={titleId}>{props.title}</title>
			<desc id={descriptionId}>{props.description}</desc>

			<g aria-hidden="true" class={styles.grid}>
				<line
					x1={-props.viewAzimuthRadius}
					x2={props.viewAzimuthRadius}
					y1="0"
					y2="0"
				/>
				<line
					x1="0"
					x2="0"
					y1={-props.viewAltitudeRadius}
					y2={props.viewAltitudeRadius}
				/>
				<For each={props.azimuthTicks}>
					{tick => (
						<line
							class={styles.tick}
							data-major={isMajorTick(tick) ? "" : undefined}
							x1={tick}
							x2={tick}
							y1={-props.viewAltitudeRadius}
							y2={props.viewAltitudeRadius}
						/>
					)}
				</For>
				<For each={props.altitudeTicks}>
					{tick => (
						<line
							class={styles.tick}
							data-major={isMajorTick(tick) ? "" : undefined}
							x1={-props.viewAzimuthRadius}
							x2={props.viewAzimuthRadius}
							y1={tick}
							y2={tick}
						/>
					)}
				</For>
			</g>

			<Show when={horizonVisible()}>
				<g
					aria-hidden="true"
					class={styles.horizon}
					data-eclipse-horizon
					style={{ transform: `translateY(${horizonTranslation()}%)` }}
				>
					<line
						x1={-props.viewAzimuthRadius}
						x2={props.viewAzimuthRadius}
						y1="0"
						y2="0"
					/>
					<text
						text-anchor="end"
						x={0.8 * props.viewAzimuthRadius}
						y={horizonLabelY()}
					>
						{props.horizonLabel}
					</text>
				</g>
			</Show>

			{props.children}

			<g aria-hidden="true" class={styles["axis-labels"]}>
				<text
					text-anchor="end"
					x={props.viewAzimuthRadius - labelInset()}
					y={-labelInset()}
				>
					+Az
				</text>
				<text
					x={labelInset()}
					y={-props.viewAltitudeRadius + 2 * labelInset()}
				>
					+Alt
				</text>
			</g>
		</svg>
	);
}

export function EclipseTrack(props: { points: null | readonly EclipseGraphPoint[] }) {
	const points = createMemo(() => props.points);
	const pathData = createMemo(() => points()?.map((point, index) =>
		`${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
	).join(" "));

	return (
		<Show when={pathData()}>
			{path => <path
				aria-hidden="true"
				class={styles.track}
				d={path()}
				data-eclipse-track
			/>}
		</Show>
	);
}
