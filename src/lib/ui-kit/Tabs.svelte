<script lang="ts">
	import type { TTab } from '#lib/types/types.ts';
	import Tab from './Tab.svelte';

	type TTabsProps = {
		tabs: TTab[];
		activeTabId: string | null;
		onChange: (tabId: string) => void;
	};

	const { tabs, activeTabId, onChange }: TTabsProps = $props();
</script>

<ul class="tabs">
	{#each tabs as tab (tab.id)}
		<Tab
			{tab}
			isActive={tab.id === activeTabId}
			onClick={(id) => {
				onChange(id);
			}}
		/>
	{/each}
</ul>
