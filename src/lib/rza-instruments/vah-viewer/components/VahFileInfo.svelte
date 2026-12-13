<script lang="ts">
	import CloseSVG from '#lib/assets/icons/CloseSVG.svelte';
	import IconButton from '#lib/ui-kit/IconButton.svelte';
	import InfoField from '#lib/ui-kit/InfoField.svelte';
	import Title from '#lib/ui-kit/Title.svelte';
	import type { TVahContentSuccess } from '../types';

	type TVahFileInfoProps = {
		mode: 'full' | 'partial';
		fileName: string;
		content: TVahContentSuccess;
		onClose?: () => void;
	};

	const { mode, fileName, content, onClose }: TVahFileInfoProps = $props();

	const info = $derived(content.content.info);
</script>

<div class="vah-file-info">
	<Title level={3}>Сведения о файле</Title>
	{#if onClose}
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
	{/if}

	<InfoField title="Имя файла" value={fileName} />
	<InfoField title="Организация" value={info.organization || 'Не указано'} />
	{#if mode === 'full'}
		<InfoField title="Подстанция" value={info.substation || 'Не указано'} />
		<InfoField title="Проверяющий" value={info.tester || 'Не указано'} />
	{/if}
	<InfoField title="Номер прибора" value={info.deviceNumber.toFixed(0) || 'Не указано'} />
	<InfoField title="Дата проверки" value={info.dateTime.toLocaleDateString() || 'Не указано'} />
</div>

<style>
	.vah-file-info {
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

	.btn {
		position: absolute;
		right: 6px;
		top: 6px;
	}
</style>
