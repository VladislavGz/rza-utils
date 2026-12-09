<script lang="ts">
	import type { TUiButtonMode, TUiSize } from '#lib/types/ui-types.ts';
	import type { Snippet } from 'svelte';

	type TToolbarButtonProps = {
		mode?: TUiButtonMode;
		onClick: () => void;
		children: Snippet;
	};

	const { mode = 'normal', onClick, children }: TToolbarButtonProps = $props();
</script>

<button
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
