<script lang="ts">
	import CloseSVG from '#lib/assets/icons/CloseSVG.svelte';
	import VisibilityOffSVG from '#lib/assets/icons/VisibilityOffSVG.svelte';
	import VisibilitySVG from '#lib/assets/icons/VisibilitySVG.svelte';
	import IconButton from '#lib/ui-kit/IconButton.svelte';
	import Paragraph from '#lib/ui-kit/Paragraph.svelte';
	import Title from '#lib/ui-kit/Title.svelte';
	import type { TVahTable } from '../types';

	type TVahFileLegendProps = {
		data: TVahTable[];
		onClose: () => void;
		onChangeVisibility: (tableId: string, isVisible: boolean) => void;
	};

	const { data, onClose, onChangeVisibility }: TVahFileLegendProps = $props();

	const attachColor = (s: HTMLSpanElement) => {
		const tableId = s.getAttribute('data-tableid');
		const table = data.find((table) => table.id === tableId);
		if (!table) return;
		s.style.borderTopColor = table.style.color;
	};
</script>

<div class="vah-file-legend">
	<Title level={3}>Легенда</Title>
	<div class="btn">
		<IconButton
			size="small"
			mode="normal"
			onClick={() => {
				onClose();
			}}
		>
			<CloseSVG />
		</IconButton>
	</div>
	<ul class="list">
		{#each data as table (table.id)}
			<li class="item">
				<span data-tableid={table.id} class="color" {@attach attachColor}></span>
				<IconButton
					size="micro"
					onClick={() => {
						onChangeVisibility(table.id, !table.isVisible);
					}}
				>
					{#if table.isVisible}
						<VisibilitySVG />
					{:else}
						<VisibilityOffSVG />
					{/if}
				</IconButton>
				<Paragraph>{table.tableName}</Paragraph>
			</li>
		{/each}
	</ul>
</div>

<style>
	.vah-file-legend {
		position: relative;
		overflow: hidden;

		padding: 10px 20px;

		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 10px;

		border-radius: 12px;
		background-color: var(--bg-info-color-0);
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.item {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.color {
		display: block;
		height: 0;
		width: 50px;
		border-top: 2px solid #fff;
	}

	.btn {
		position: absolute;
		right: 6px;
		top: 6px;
	}
</style>
