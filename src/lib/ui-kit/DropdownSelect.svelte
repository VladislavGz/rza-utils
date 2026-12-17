<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import Paragraph from './Paragraph.svelte';
	import InteractiveArrow from './InteractiveArrow.svelte';

	type TDropdownSelectProps = {
		title?: string;
		selected: Snippet;
		children: Snippet;
	};

	const { title, selected, children }: TDropdownSelectProps = $props();

	let isOpen = $state<boolean>(false);

	const open = () => (isOpen = true);
	const close = () => (isOpen = false);
	const changeState = () => (isOpen ? close() : open());
</script>

<svelte:window onclick={close}/>

<div class="dropdown">
	{#if title}
		<Paragraph>{title}</Paragraph>
	{/if}

	<div class="dropdown-main">
		<button class="selector" onclick={(e) => {
            e.stopPropagation();
            changeState();
        }}>
			{@render selected()}
			<InteractiveArrow size="small" direction={isOpen ? 'up' : 'down'} />
		</button>

		<div class="g-scrollable-v dropdown-container {isOpen ? '_open' : null}">
			{@render children()}
		</div>
	</div>
</div>

<style>
	.dropdown {
		width: 100%;
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 20px;

		user-select: none;
	}

	.dropdown-main {
		position: relative;
		width: 100%;
	}

	.selector {
		width: 100%;
		height: 48px;
		padding: 0 12px;

		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 10px;

		border-radius: 24px;
		background-color: var(--bg-main-color-0);

		transition: background-color 0.1s ease-in;
		cursor: pointer;

		&:hover {
			background-color: var(--bg-main-color-p100);
		}
	}

	.dropdown-container {
		position: absolute;
		top: 120%;

		transform-origin: 0 0;
		transform: scaleY(0);

		width: 100%;
        max-height: 300px;

		border-radius: 24px;
		border: 3px solid var(--pale-text-color);
		background-color: var(--bg-main-color-0);

		transition: 0.1s ease-in;
        overflow-x: hidden;
        overflow-y: auto;

		z-index: 2;

		&._open {
			transform: scaleY(1);
		}
	}
</style>
