<script lang="ts">
	import ErrorComponent from '#lib/ui-kit/ErrorComponent.svelte';
	import { onMount } from 'svelte';
	import { themeState } from '#lib/services/themeService.svelte.ts';
	import { Vah } from '#lib/rza-instruments/core/Vah/Vah.ts';
	import type { TVahContentSuccess } from '../types';
	import type { TVahViewPosition } from '#lib/rza-instruments/core/Vah/types.ts';
	import type { TCtxPoint } from '#lib/rza-instruments/core/Drawer/types.ts';

	type TVahComponentProps = {
		content: TVahContentSuccess;
		onChangeViewPos: (e: TVahViewPosition) => void;
	};

	const { content, onChangeViewPos }: TVahComponentProps = $props();

	let err = $state.raw<Error | null>(null);

	let container: HTMLDivElement, staticLayer: HTMLCanvasElement, dynamicLayer: HTMLCanvasElement;

	onMount(() => {
		try {
			const vah = new Vah(container, staticLayer, dynamicLayer);

			vah.onVah('scale', (e) => {
				const { scale, cursor: m } = e;
				if (!m) return;

				const dsc =
					(scale.currentScale - content.viewPosition.scale.currentScale) / scale.currentScale;
				const dsv =
					(scale.voltageScale - content.viewPosition.scale.voltageScale) / scale.voltageScale;

				const dx = (m.x - content.viewPosition.origin.x) * dsc;
				const dy = (m.y - content.viewPosition.origin.y - vah.getBaseVoltageCtx()) * dsv;

				onChangeViewPos({
					scale,
					origin: {
						x: content.viewPosition.origin.x + dx,
						y: content.viewPosition.origin.y + dy
					}
				});
			});

			vah.onVah('move', (e) => {
				const newOrigin: TCtxPoint = {
					x: content.viewPosition.origin.x + e.movement.x,
					y: content.viewPosition.origin.y + e.movement.y
				};

				onChangeViewPos({
					...content.viewPosition,
					origin: newOrigin
				});
			});

			$effect(() => {
				vah.setColorMode(themeState.currentColorMode);
			});

			$effect(() => {
				vah.setStaticFrame({
					data: content.content.data,
					viewPosition: content.viewPosition,
					viewSettings: content.viewSettings
				});
			});

			return () => vah.destroy();
		} catch (error) {
			err = error as Error;
		}
	});
</script>

<div bind:this={container} class="vah">
	<canvas bind:this={staticLayer} class="layer cnv static-layer"></canvas>
	<canvas bind:this={dynamicLayer} class="layer cnv dynamic-layer"></canvas>
	{#if err}
		<div class="layer">
			<ErrorComponent message={err.message} />
		</div>
	{/if}
</div>

<style>
	.vah {
		width: 100%;
		height: 100%;

		display: grid;
		grid-template-columns: 1fr;
		grid-template-rows: 1fr;

		/* border: 1px solid #fff; */

		overflow: hidden;
	}

	.layer {
		grid-column: 1/2;
		grid-row: 1/2;
	}

	.cnv {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
