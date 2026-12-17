<script lang="ts">
	import { tooltip } from '#lib/actions/tooltip/tooltip.svelte.ts';
	import type { TTooltipPlacment } from '#lib/actions/tooltip/types.ts';
	import type { TUiButtonMode } from '#lib/types/ui-types.ts';
	import type { Snippet } from 'svelte';

	type TToolbarButtonProps = {
		mode?: TUiButtonMode;
		tooltipMessage?: string;
		tooltipPlacment?: TTooltipPlacment;
		onClick: () => void;
		children: Snippet;
	};

	const {
		mode = 'normal',
		tooltipMessage,
		tooltipPlacment,
		onClick,
		children
	}: TToolbarButtonProps = $props();
</script>

<button
	use:tooltip={{ content: tooltipMessage, placement: tooltipPlacment }}
	type="button"
	class="toolbar-button _mode-{mode}"
	onclick={() => {
		onClick();
	}}
>
	{@render children()}</button
>

<style>
	.toolbar-button {
		width: var(--icon-button-size-small);
		aspect-ratio: 1;
		padding: 2px;

		border-radius: 6px;

		&._mode-normal {
			fill: var(--icon-button-color-normal);
			background-color: transparent;

			&:hover {
				fill: var(--icon-button-color-hover);
				background-color: var(--bg-main-color-p100);
			}
		}

		&._mode-active {
			fill: var(--icon-button-color-hover);
			background-color: var(--bg-main-color-p200);

			&:hover {
				background-color: var(--bg-main-color-p100);
			}
		}
	}
</style>
