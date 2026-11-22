<script lang="ts">
	import ErrorComponent from '#lib/ui-kit/ErrorComponent.svelte';
	import { onMount } from 'svelte';
	import { themeState } from '#lib/services/themeService.svelte.ts';
	import type { ISchemeKzDragEvent, TSchemeKzTypeOfDamage } from '../core/SchemeKz/types';
	import { SchemeKz } from '../core/SchemeKz/SchemeKz';

	type TSchemeKzComponentProps = {
		damageType: TSchemeKzTypeOfDamage;
		controlDistance: number;
		onDrag: (e: ISchemeKzDragEvent) => void;
	};

	const { damageType, controlDistance, onDrag }: TSchemeKzComponentProps = $props();

	let err = $state.raw<Error | null>(null);

	let container: HTMLDivElement, staticLayer: HTMLCanvasElement, dynamicLayer: HTMLCanvasElement;

	onMount(() => {
		try {
			const scheme = new SchemeKz(container, staticLayer, dynamicLayer);
			scheme.onSchemeKz('drag', (e) => onDrag(e));

			$effect(() => {
				scheme.setColorMode(themeState.currentColorMode);
			});

			$effect(() => {
				scheme.setStaticFrame({ damageType });
			});

			$effect(() => {
				scheme.setDynamicFrame({ controlDistance });
			});

			return () => scheme.destroy();
		} catch (error) {
			err = error as Error;
		}
	});
</script>

<div bind:this={container} class="scheme-kz">
	<canvas bind:this={staticLayer} class="layer cnv static-layer"></canvas>
	<canvas bind:this={dynamicLayer} class="layer cnv dynamic-layer"></canvas>
	{#if err}
		<div class="layer">
			<ErrorComponent message={err.message} />
		</div>
	{/if}
</div>

<style>
	.scheme-kz {
		width: 100%;
		/* aspect-ratio: 1; */

		display: grid;
		grid-template-columns: 1fr;
		grid-template-rows: 1fr;

		outline: 1px solid #fff;

		overflow: hidden;
	}

	.layer {
		grid-column: 1/2;
		grid-row: 1/2;
	}

	.cnv {
		display: block;
		width: 100%;
		height: 300px;
	}
</style>
