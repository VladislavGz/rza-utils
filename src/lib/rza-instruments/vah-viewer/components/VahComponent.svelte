<script lang="ts">
	import ErrorComponent from '#lib/ui-kit/ErrorComponent.svelte';
	import { onMount } from 'svelte';
	import { themeState } from '#lib/services/themeService.svelte.ts';
	import { Vah } from '#lib/rza-instruments/core/Vah/Vah.ts';
	import type { TVahContentSuccess } from '../types';

	type TVahComponentProps = {
		content: TVahContentSuccess;
	};

	const { content }: TVahComponentProps = $props();

	let err = $state.raw<Error | null>(null);

	let container: HTMLDivElement, staticLayer: HTMLCanvasElement, dynamicLayer: HTMLCanvasElement;

	onMount(() => {
		try {
			const vah = new Vah(container, staticLayer, dynamicLayer);

			$effect(() => {
				vah.setColorMode(themeState.currentColorMode);
			});

			$effect(() => {
				// vah.setStaticFrame();
			});

			$effect(() => {
				// vah.setDynamicFrame({ controlDistance });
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
