<script lang="ts">
	import type { TUiButtonMode } from '#lib/types/ui-types.ts';
	import type { Snippet } from 'svelte';

	type TToolbarButtonTextProps = {
		mode?: TUiButtonMode;
		onClick: () => void;
		children: Snippet;
	};

	const { mode = 'normal', onClick, children }: TToolbarButtonTextProps = $props();
</script>

<button
	type="button"
	class="g-minimal-text _g-font-main toolbar-button-text _mode-{mode}"
	onclick={onClick}>{@render children()}</button
>

<style>
	.toolbar-button-text {
		height: var(--icon-button-size-small);
		width: max-content;
		padding: 0 8px;

		border-radius: 6px;

		&._mode-normal {
			color: var(--icon-button-color-normal);
			background-color: transparent;

			&:hover {
				color: var(--icon-button-color-hover);
				background-color: var(--bg-main-color-p100);
			}
		}

		&._mode-active {
			color: var(--icon-button-color-hover);
			background-color: var(--bg-main-color-p200);
            pointer-events: none;

			&:hover {
				background-color: var(--bg-main-color-p100);
			}
		}
	}
</style>
