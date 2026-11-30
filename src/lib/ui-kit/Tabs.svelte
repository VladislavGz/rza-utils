<script lang="ts">
	import type { TTab } from '#lib/types/types.ts';
	import Tab from './Tab.svelte';

	type TTabsProps = {
		tabs: TTab[];
		activeTabId: string | null;
		onChange: (tabId: string) => void;
		onClose: (tabId: string) => void;
	};

	const { tabs, activeTabId, onChange, onClose }: TTabsProps = $props();

	let ul: HTMLUListElement;
</script>

<ul
	class="tabs"
	bind:this={ul}
	onwheel={(e) => {
		ul.scrollLeft += e.deltaY;
	}}
>
	{#each tabs as tab (tab.id)}
		<Tab
			{tab}
			isActive={tab.id === activeTabId}
			onClick={(id) => {
				onChange(id);
			}}
			onClose={(id) => {
				onClose(id);
			}}
		/>
	{/each}
</ul>

<style>
	.tabs {
		padding: 12px 0;

		display: flex;
		flex-direction: row;

		overflow-x: scroll;
	}

	.tabs::-webkit-scrollbar {
		display: none;
	}
</style>
