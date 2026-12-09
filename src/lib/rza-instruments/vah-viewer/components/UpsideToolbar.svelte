<script lang="ts">
	import FunctionSVG from '#lib/assets/icons/FunctionSVG.svelte';
	import HdrAutoSVG from '#lib/assets/icons/HdrAutoSVG.svelte';
	import InfoISVG from '#lib/assets/icons/InfoISVG.svelte';
	import LegendToggleSVG from '#lib/assets/icons/LegendToggleSVG.svelte';
	import PointScanSVG from '#lib/assets/icons/PointScanSVG.svelte';
	import LogoCommon from '#lib/components/LogoCommon.svelte';
	import ThemeButton from '#lib/components/ThemeButton.svelte';
	import ToolbarButton from '#lib/ui-kit/ToolbarButton.svelte';
	import type { TVahPanelOption, TVahPanelOptions } from '../types';

	type TUpsideToolbarProps = {
		display: boolean;
		panelState: TVahPanelOptions;
		onChangeOption: (option: TVahPanelOption) => void;
	};

	const { display, panelState, onChangeOption }: TUpsideToolbarProps = $props();
</script>

<div class="upside-toolbar">
	<div class="container">
		<LogoCommon />
		{#if display}
			<div class="panel">
				<ToolbarButton
					mode={panelState.info ? 'active' : 'normal'}
					onClick={() => {
						onChangeOption('info');
					}}
				>
					<InfoISVG />
				</ToolbarButton>
				<ToolbarButton
					mode={panelState.legend ? 'active' : 'normal'}
					onClick={() => {
						onChangeOption('legend');
					}}
				>
					<LegendToggleSVG />
				</ToolbarButton>
				<ToolbarButton
					mode={panelState.autoscale ? 'active' : 'normal'}
					onClick={() => {
						onChangeOption('autoscale');
					}}
				>
					<HdrAutoSVG />
				</ToolbarButton>
				<ToolbarButton
					mode={panelState.smooth ? 'active' : 'normal'}
					onClick={() => {
						onChangeOption('smooth');
					}}
				>
					<FunctionSVG />
				</ToolbarButton>
				<ToolbarButton
					mode={panelState.points ? 'active' : 'normal'}
					onClick={() => {
						onChangeOption('points');
					}}
				>
					<PointScanSVG />
				</ToolbarButton>
			</div>
		{/if}
	</div>

	<ThemeButton size="medium" />
</div>

<style>
	.upside-toolbar {
		padding-block: 4px;

		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;

		border-bottom: 2px solid var(--pale-text-color);
	}

	.container {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 40px;
	}

	.panel {
		display: flex;
		flex-direction: row;
		gap: 10px;
	}
</style>
