<script lang="ts">
	import type { Snippet } from 'svelte';

	type TTextButtonProps = {
		onClick: () => void;
		children: Snippet;
	};

	const { onClick, children }: TTextButtonProps = $props();
</script>

<button type="button" class="g-main-text _g-font-main text-button" onclick={onClick}>{@render children()}</button>

<style>
	.text-button {
        width: 180px;
        height: 40px;

        border-radius: 20px;
        background-color: var(--bg-main-color-0);

        transition: background-color 0.1s ease-in;
		cursor: pointer;

		&:hover {
			background-color: var(--bg-main-color-p100);
		}
	}
</style>
