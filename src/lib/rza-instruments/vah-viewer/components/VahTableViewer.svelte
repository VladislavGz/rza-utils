<script lang="ts">
	import type { TVahContentSuccess } from '../types';
	import VahFileInfo from './VahFileInfo.svelte';
	import VahTableComponent from './VahTableComponent.svelte';

	type TVahTableViewerProps = {
		fileName: string;
		content: TVahContentSuccess;
	};

	const { fileName, content }: TVahTableViewerProps = $props();
</script>

<div class="g-scrollable-v vah-table-viewer">
	<div class="file-info-container">
		<VahFileInfo mode="full" {content} {fileName} />
	</div>

	<div class="g-scrollable-v wrapper">
		{#each content.content.data as table (table.id)}
			<VahTableComponent {table} />
		{/each}
	</div>
</div>

<style>
	.vah-table-viewer {
		padding-bottom: 26px;

		display: flex;
		flex-direction: row;
		justify-content: flex-start;
		gap: 20px;

		overflow: hidden;
	}

	.wrapper {
		width: 100%;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		gap: 20px;

		overflow-y: scroll;
	}

	@media (width < 760px) {
		.vah-table-viewer {
			flex-direction: column;
			overflow-y: scroll;
		}

		.wrapper {
			overflow: visible;
		}
	}
</style>
