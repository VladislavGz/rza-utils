<script lang="ts">
	import type { TVahTable } from '../types';

	type TVahTableComponentProps = {
		table: TVahTable;
	};

	const { table }: TVahTableComponentProps = $props();

	const attachColor = (span: HTMLSpanElement) => {
		span.style.backgroundColor = table.style.color;
	};
</script>

{#snippet cell(value: string | number)}
	<div class="g-main-text _g-font-main vah-table-cell" role="columnheader">
		{value}
	</div>
{/snippet}

{#snippet row(values: [number | string, string, string], role: 'row' | 'head-row' = 'row')}
	<div class="vah-table-row {role === 'head-row' ? 'vah-table-head' : null}">
        {@render cell(values[0])}
		{@render cell(values[1])}
		{@render cell(values[2])}
	</div>
{/snippet}

{#snippet datarow(name: string)}
	<div class="vah-table-row data-row">
		<span class="color" {@attach attachColor}></span>
		<p class="g-main-text _g-font-main vah-table-datacell">{name}</p>
	</div>
{/snippet}

<div class="vah-table" role="table">
	{@render datarow(table.tableName)}
	{@render row(['№', 'Напряжение, В', 'Ток, А'], 'head-row')}
	{#each table.points as { voltage, current }, index}
		{@render row([index, voltage.toString(), current.toString()])}
	{/each}
</div>

<style>
	.vah-table {
		/* width: 320px; */
		height: min-content;

		display: grid;
		grid-template-columns: auto auto auto;

		border-radius: 12px;
		border: 2px solid var(--bg-main-color-p200);
		overflow: hidden;
	}

	.vah-table-row {
		display: grid;
		grid-template-columns: subgrid;
		grid-column: 1 / -1;
		align-items: center;
		text-align: right;
	}

	.vah-table-head {
		background-color: var(--bg-main-color-p200);
		text-align: center;
	}

	.vah-table-row:not(.vah-table-head):nth-child(even) {
		background-color: var(--bg-main-color-p100);
	}

	.vah-table-row:not(.vah-table-head):hover {
		background-color: var(--bg-main-color-p200);
	}

	.data-row {
		padding: 8px 18px;
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 10px;
		background-color: var(--bg-main-color-p200);
	}

	.vah-table-cell {
		padding: 8px 18px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.vah-table-datacell {
		text-align: center;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.color {
		display: block;
		width: 50px;
		min-width: 50px;
		height: 4px;

		border-radius: 2px;
		background-color: var(--bg-main-color-0);
	}
</style>
