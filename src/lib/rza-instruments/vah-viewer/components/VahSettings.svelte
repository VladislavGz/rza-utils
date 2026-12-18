<script lang="ts">
	import ColorSelect from '#lib/rza-instruments/components/ColorSelect/ColorSelect.svelte';
	import type { TLineStyle } from '#lib/rza-instruments/core/Phasor/types.ts';
	import ColorSpan from '#lib/ui-kit/ColorSpan.svelte';
	import DropdownItem from '#lib/ui-kit/DropdownItem.svelte';
	import DropdownSelect from '#lib/ui-kit/DropdownSelect.svelte';
	import Paragraph from '#lib/ui-kit/Paragraph.svelte';
	import RadioSelect from '#lib/ui-kit/RadioSelect/RadioSelect.svelte';
	import RadioSelectItem from '#lib/ui-kit/RadioSelect/RadioSelectItem.svelte';
	import Range from '#lib/ui-kit/Range/Range.svelte';
	import TextButton from '#lib/ui-kit/TextButton.svelte';
	import type { TVahStyle, TVahTable } from '../types';

	type TVahSettingsProps = {
		data: TVahTable[];
		onConfirm: () => void;
		onCancel: () => void;

		onChangeLineStyle: (tableId: string, style: TLineStyle) => void;
		onChangeLineWidth: (tableId: string, lineWidth: number) => void;
		onChangeLineColor: (tableId: string, lineColor: string) => void;
	};

	const {
		data,
		onConfirm,
		onCancel,
		onChangeLineStyle,
		onChangeLineWidth,
		onChangeLineColor
	}: TVahSettingsProps = $props();

	// svelte-ignore state_referenced_locally
	let selectedTable = $state<TVahTable | undefined>(data[0]);

	const nonSelectedData = $derived.by<TVahTable[]>(() => {
		return data.filter((table) => table.id !== selectedTable?.id);
	});

	const lineStyleNames: Record<TLineStyle, string> = {
		solid: 'сплошная',
		dashed: 'пунктирная'
	};
</script>

{#snippet tableElem(table: TVahTable)}
	<div class="table-elem">
		<ColorSpan {...table.style} />
		<Paragraph>{table.tableName}</Paragraph>
	</div>
{/snippet}

{#snippet lineStyleElem(style: TVahStyle)}
	<div class="line-style-elem">
		<ColorSpan {...style} />
		<Paragraph>
			{lineStyleNames[style.lineStyle]}
		</Paragraph>
	</div>
{/snippet}

<div class="vah-settings">
	<DropdownSelect>
		{#snippet selected()}
			{#if selectedTable}
				{@render tableElem(selectedTable)}
			{:else}
				<Paragraph>Данные не выбраны</Paragraph>
			{/if}
		{/snippet}
		{#if nonSelectedData.length}
			{#each nonSelectedData as table (table.id)}
				<DropdownItem
					onSelect={() => {
						selectedTable = table;
					}}
				>
					{@render tableElem(table)}
				</DropdownItem>
			{/each}
		{:else}
			<Paragraph>Нет данных для выбора</Paragraph>
		{/if}
	</DropdownSelect>

	{#if selectedTable}
		<span class="selector"></span>
		<RadioSelect legend="Стиль линии">
			<RadioSelectItem
				onSelect={() => {
					selectedTable && onChangeLineStyle(selectedTable.id, 'solid');
				}}
				isActive={selectedTable.style.lineStyle === 'solid'}
			>
				{@render lineStyleElem({
					...selectedTable.style,
					lineStyle: 'solid'
				})}
			</RadioSelectItem>
			<RadioSelectItem
				onSelect={() => {
					selectedTable && onChangeLineStyle(selectedTable.id, 'dashed');
				}}
				isActive={selectedTable.style.lineStyle === 'dashed'}
			>
				{@render lineStyleElem({
					...selectedTable.style,
					lineStyle: 'dashed'
				})}
			</RadioSelectItem>
		</RadioSelect>

		<span class="selector"></span>

		<Range
			legend="Толщина линии"
			min={1}
			max={5}
			value={selectedTable.style.lineWidth}
			onChange={(lineWidth) => {
				selectedTable && onChangeLineWidth(selectedTable.id, lineWidth);
			}}
		/>

		<span class="selector"></span>

		<ColorSelect
			legend="Цвет линии"
			activeColor={selectedTable.style.color}
			onSelect={(lineColor) => {
				selectedTable && onChangeLineColor(selectedTable.id, lineColor);
			}}
		/>

		<span class="selector"></span>
	{:else}
		<Paragraph>Выберите таблицу для настройки</Paragraph>
	{/if}

	<div class="btn-wrapper">
		<TextButton onClick={onConfirm}>Применить</TextButton>
		<TextButton onClick={onCancel}>Отмена</TextButton>
	</div>
</div>

<style>
	.vah-settings {
		display: flex;
		flex-direction: column;
		gap: 26px;
	}

	.btn-wrapper {
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 10px;
	}

	.table-elem {
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
		gap: 10px;
	}

	.line-style-elem {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.selector {
		display: block;
		width: 100%;
		border-top: 1px solid var(--bg-main-color-0);
	}
</style>
