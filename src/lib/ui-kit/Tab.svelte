<script lang="ts">
	import type { TTab } from '#lib/types/types.ts';

	type TTabProps = {
		tab: TTab;
		isActive: boolean;
		onClick: (id: string) => void;
	};

	const { tab, isActive, onClick }: TTabProps = $props();

	const handleClick = () => {
		if (isActive) return;
		onClick(tab.id);
	};
</script>

<li class="tab-item">
	<button onclick={handleClick} class="tab-btn {isActive ? '_active' : null}">{tab.name}</button>
</li>

<style>
	.tab-item {
		display: block;
	}

	.tab-btn {
		&._active {
			pointer-events: none;
		}
	}
</style>
