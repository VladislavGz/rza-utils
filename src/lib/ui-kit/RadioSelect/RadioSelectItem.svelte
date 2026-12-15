<script lang="ts">
	import type { Snippet } from 'svelte';

	type TRadioSelectItemProps = {
		isActive: boolean;
		onSelect: () => void;
		children: Snippet;
	};

	const { isActive, onSelect, children }: TRadioSelectItemProps = $props();
</script>

<label class="g-main-text _g-font-main radio-item {isActive ? '_active' : null}">
	<input class="g-visually-hidden" type="radio" checked={isActive} onchange={onSelect} />
	{@render children()}
</label>

<style>
	.radio-item {
		height: 48px;
		padding: 0 24px;

		display: flex;

		border-radius: 24px;

		cursor: pointer;

		transition: background-color 0.1s ease-in;

		&:hover {
			background-color: var(--bg-main-color-p100);
		}

		&._active {
			pointer-events: none;
			background-color: var(--bg-main-color-0);
		}
	}
</style>
