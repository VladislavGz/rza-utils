<script lang="ts">
	import ErrorComponent from '#lib/ui-kit/ErrorComponent.svelte';
	import { onMount } from 'svelte';
	import { themeState } from '#lib/services/themeService.svelte.ts';
	import { Vah } from '#lib/rza-instruments/core/Vah/Vah.ts';
	import type { TVahContentSuccess } from '../types';
	import type { TVahViewPosition, TVahViewSettings } from '#lib/rza-instruments/core/Vah/types.ts';
	import type { TCtxPoint } from '#lib/rza-instruments/core/Drawer/types.ts';

	type TVahComponentProps = {
		content: TVahContentSuccess;
		viewSettings: TVahViewSettings;
		onChangeViewPos: (e: TVahViewPosition) => void;
	};

	const { content, viewSettings, onChangeViewPos }: TVahComponentProps = $props();

	let err = $state.raw<Error | null>(null);

	let container: HTMLDivElement, staticLayer: HTMLCanvasElement, dynamicLayer: HTMLCanvasElement;

	onMount(() => {
		try {
			const vah = new Vah(container, staticLayer, dynamicLayer);

			vah.onVah('scale', (e) => {
				const { newScale, oldVp, cursor: m } = e;
				if (!m) return;

				const dsc = (newScale.currentScale - oldVp.scale.currentScale) / newScale.currentScale;
				const dsv = (newScale.voltageScale - oldVp.scale.voltageScale) / newScale.voltageScale;

				const dx = (m.x - oldVp.origin.x) * dsc;
				const dy = (m.y - oldVp.origin.y - vah.getBaseVoltageCtx()) * dsv;

				onChangeViewPos({
					scale: newScale,
					origin: {
						x: oldVp.origin.x + dx,
						y: oldVp.origin.y + dy
					}
				});
			});

			vah.onVah('move', (e) => {
				const { oldVp, movement } = e;

				const newOrigin: TCtxPoint = {
					x: oldVp.origin.x + movement.x,
					y: oldVp.origin.y + movement.y
				};

				onChangeViewPos({
					...oldVp,
					origin: newOrigin
				});
			});

			$effect(() => {
				vah.setColorMode(themeState.currentColorMode);
			});

			$effect(() => {
				vah.setStaticFrame({
                    //пересборка массива нужна для создания глубокой реактивной зависимости от элементов массива
					data: [...content.content.data],
					viewPosition: content.viewPosition,
					viewSettings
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
