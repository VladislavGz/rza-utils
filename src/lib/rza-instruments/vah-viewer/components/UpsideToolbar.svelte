<script lang="ts">
	import FunctionSVG from '#lib/assets/icons/FunctionSVG.svelte';
	import HdrAutoSVG from '#lib/assets/icons/HdrAutoSVG.svelte';
	import InfoISVG from '#lib/assets/icons/InfoISVG.svelte';
	import LegendToggleSVG from '#lib/assets/icons/LegendToggleSVG.svelte';
	import MagnetSVG from '#lib/assets/icons/MagnetSVG.svelte';
	import PointScanSVG from '#lib/assets/icons/PointScanSVG.svelte';
	import PrintSVG from '#lib/assets/icons/PrintSVG.svelte';
	import SaveSVG from '#lib/assets/icons/SaveSVG.svelte';
	import SettingsSVG from '#lib/assets/icons/SettingsSVG.svelte';
	import LogoCommon from '#lib/components/LogoCommon.svelte';
	import ThemeButton from '#lib/components/ThemeButton.svelte';
	import ToolbarButton from '#lib/ui-kit/ToolbarButton.svelte';
	import ToolbarButtonText from '#lib/ui-kit/ToolbarButtonText.svelte';
	import type { TVahPanelOption, TVahPanelOptions, TVahViewerMode } from '../types';

	type TUpsideToolbarProps = {
		viewMode: TVahViewerMode;
		display: boolean;
		panelState: TVahPanelOptions;
		onChangeOption: (option: TVahPanelOption) => void;
		onChangeViewMode: (mode: TVahViewerMode) => void;
		onPrint: () => void;
		onSave: () => void;
	};

	const {
		viewMode,
		display,
		panelState,
		onChangeOption,
		onChangeViewMode,
		onSave,
		onPrint
	}: TUpsideToolbarProps = $props();
</script>

<div class="upside-toolbar">
	<div class="container">
		<LogoCommon />
		{#if display}
			<div class="panel">
				<div class="subpanel">
					<ToolbarButtonText
						mode={viewMode === 'grapher' ? 'active' : 'normal'}
						onClick={() => {
							onChangeViewMode('grapher');
						}}>График</ToolbarButtonText
					>
					<ToolbarButtonText
						mode={viewMode === 'table' ? 'active' : 'normal'}
						onClick={() => {
							onChangeViewMode('table');
						}}>Таблица</ToolbarButtonText
					>
				</div>
				{#if viewMode === 'grapher'}
					<div class="subpanel">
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
						<ToolbarButton
							mode={panelState.magnet ? 'active' : 'normal'}
							onClick={() => {
								onChangeOption('magnet');
							}}
						>
							<MagnetSVG />
						</ToolbarButton>
					</div>
				{/if}
				<div class="subpanel">
					<ToolbarButton
						mode="normal"
						onClick={() => {
                            onChangeOption('settings');
                        }}
					>
						<SettingsSVG />
					</ToolbarButton>
					<ToolbarButton
						mode="normal"
						onClick={onSave}
					>
						<PrintSVG />
					</ToolbarButton>
					<ToolbarButton
						mode="normal"
						onClick={onPrint}
					>
						<SaveSVG />
					</ToolbarButton>
				</div>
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
		gap: 15px;
	}

	.subpanel {
		display: flex;
		flex-direction: row;
		gap: 10px;

		&:not(:first-child) {
			border-left: 1px solid var(--bg-main-color-p100);
			padding-left: 15px;
		}
	}
</style>
