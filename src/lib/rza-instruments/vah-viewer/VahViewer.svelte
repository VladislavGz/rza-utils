<script lang="ts">
	import ErrorComponent from '#lib/ui-kit/ErrorComponent.svelte';
	import FileInput from '#lib/ui-kit/FileInput.svelte';
	import Loader from '#lib/ui-kit/Loader.svelte';
	import Modal from '#lib/ui-kit/Modal.svelte';
	import Tabs from '#lib/ui-kit/Tabs.svelte';
	import { getId } from '#lib/utils/getId.ts';
	import { untrack } from 'svelte';
	import UpsideToolbar from './components/UpsideToolbar.svelte';
	import VahComponent from './components/VahComponent.svelte';
	import VahFileInfo from './components/VahFileInfo.svelte';
	import VahFileLegend from './components/VahFileLegend.svelte';
	import VahSettings from './components/VahSettings.svelte';
	import VahTableViewer from './components/VahTableViewer.svelte';
	import type { TVahFile, TVahPanelOptions, TVahStyle, TVahViewerState } from './types';
	import { getExampleVah } from './utils/getExampleVah';
	import { parseVahContent } from './utils/vahParser';
	import { serializeVahFile } from './utils/vahSerializer';

	const vvState = $state<TVahViewerState>({
		viewMode: 'grapher',
		files: [],
		activeTabId: null
	});

	const viewedVahFile = $derived<TVahFile | null>(
		vvState.files.find((file) => file.id === vvState.activeTabId) || null
	);

	const controlOptions = $state({
		info: true,
		legend: true,
		smooth: true,
		points: true,
		magnet: true,
		settings: false
	});

	const panelOptions = $derived<TVahPanelOptions>({
		...controlOptions,
		autoscale: viewedVahFile
			? viewedVahFile.content.status === 'success'
				? viewedVahFile.content.viewPosition === 'auto'
				: false
			: false
	});

	const maxFilesCount: number = 100;
	const format: string = '.r21_transI';

	const error: Error | null = $derived.by(() => {
		if (vvState.files.length > maxFilesCount)
			return new Error(
				`Открыто слишком много файлов (${vvState.files.length}). Выберите не более ${maxFilesCount} файлов`
			);
		return null;
	});

	const handleInput = (files: File[]) => {
		const vahFiles: TVahFile[] = Array.from(files).map((file) => {
			const vahFile = $state<TVahFile>({
				id: getId(),
				name: file.name,
				content: { status: 'loading' }
			});

			parseVahContent(file).then((result) => {
				vahFile.content = result;
			});

			return vahFile;
		});

		vvState.files.push(...vahFiles);

		if (!vvState.activeTabId) {
			vvState.activeTabId = vvState.files[0]?.id || null;
		}
	};

	const resetState = () => {
		vvState.files = [];
		vvState.activeTabId = null;
	};

	const closeFile = (fileId: string) => {
		const index = vvState.files.findIndex((file) => file.id === fileId);
		if (index === -1) return;

		vvState.files.splice(index, 1);

		if (vvState.files.length) {
			if (vvState.activeTabId === fileId) {
				vvState.activeTabId = vvState.files[index]
					? vvState.files[index].id
					: vvState.files[index - 1].id;
			}
		} else {
			vvState.activeTabId = null;
		}
	};

	/**
	 * Объект для запоминания исходных стилей перед редактированием,
	 * чтобы вернутсья к ним в случае отмены
	 */
	let rememberedStyles: Record<string, TVahStyle> = {};

	$effect(() => {
		if (!panelOptions.settings) return;

		untrack(() => {
			if (viewedVahFile?.content.status !== 'success') return;

			try {
				rememberedStyles = {};
				viewedVahFile.content.content.data.forEach(
					(table) => (rememberedStyles[table.id] = { ...table.style })
				);
			} catch (error) {
				rememberedStyles = {};
				console.error('Не удалось запомнить стили перед редактированием');
				console.error(error);
			}
		});
	});

	const cancelSettings = () => {
		if (viewedVahFile?.content.status !== 'success') return;

		viewedVahFile.content.content.data.forEach((table) => {
			const style = rememberedStyles[table.id];

			if (!style) {
				console.error(`Не удалось восстановить стиль для таблицы ${table.tableName}`);
				return;
			}

			table.style = style;
		});

		controlOptions.settings = false;
	};

	const confirmSettings = () => {
		controlOptions.settings = false;
	};

	const handleChangeTableStyle = (tableId: string, style: Partial<TVahStyle>) => {
		if (viewedVahFile?.content.status !== 'success') return;
		const table = viewedVahFile.content.content.data.find((table) => table.id === tableId);
		if (!table) return;

		table.style = {
			...table.style,
			...style
		};
	};

	const handleSaveFile = () => {
		if (!viewedVahFile) return;
		serializeVahFile(viewedVahFile)
			.then((xml) => {
				const fileName = viewedVahFile.name.toLowerCase().endsWith('.r21_transi')
					? viewedVahFile.name
					: `${viewedVahFile.name}.r21_transI`;

				const blob = new Blob([xml], { type: '' });
				const url = URL.createObjectURL(blob);

				const a = document.createElement('a');
				a.href = url;
				a.download = fileName;
				a.style.display = 'none';
				document.body.appendChild(a);
				a.click();
				a.remove();

				// Освобождаем object URL чуть позже, чтобы браузер успел начать скачивание
				setTimeout(() => URL.revokeObjectURL(url), 1000);
			})
			.catch((e) => {
				console.error(`Ошибка сериализации файла ${viewedVahFile.name}`);
				console.error(e);
			});
	};
</script>

<div class="vah-viewer">
	<UpsideToolbar
		viewMode={vvState.viewMode}
		display={!!viewedVahFile && viewedVahFile.content.status === 'success'}
		panelState={panelOptions}
		onChangeOption={(opt) => {
			if (opt === 'autoscale') {
				if (viewedVahFile && viewedVahFile.content.status === 'success') {
					viewedVahFile.content.viewPosition = 'auto';
				}
			} else {
				controlOptions[opt] = !controlOptions[opt];
			}
		}}
		onChangeViewMode={(mode) => {
			vvState.viewMode = mode;
		}}
		onSave={handleSaveFile}
		onPrint={() => {}}
	/>
	{#if vvState.files.length}
		{#if error}
			<ErrorComponent message={error.message} button="Ок" onClick={resetState} />
		{:else}
			<div class="vah-content-container">
				<Tabs
					tabs={vvState.files}
					activeTabId={vvState.activeTabId}
					onChange={(id) => {
						vvState.activeTabId = id;
					}}
					onClose={(id) => {
						closeFile(id);
					}}
				/>
				{#if viewedVahFile}
					{#if viewedVahFile.content.status === 'loading'}
						<Loader />
					{:else if viewedVahFile.content.status === 'success'}
						{#if vvState.viewMode === 'grapher'}
							<div class="wrapper">
								<div class="abs-container">
									{#if panelOptions.info}
										<VahFileInfo
											mode="partial"
											fileName={viewedVahFile.name}
											content={viewedVahFile.content}
											onClose={() => {
												controlOptions.info = false;
											}}
										/>
									{/if}
									{#if panelOptions.legend}
										<VahFileLegend
											data={viewedVahFile.content.content.data}
											onClose={() => {
												controlOptions.legend = false;
											}}
											onChangeVisibility={(tabelId, isVisible) => {
												if (viewedVahFile.content.status !== 'success') return;
												const data = viewedVahFile.content.content.data;
												const index = data.findIndex((table) => table.id === tabelId);
												if (index === -1) return;

												/**
												 * Здесь нужно именно пересобирать объект TVahTable, а не просто
												 * менять свойство isVisible. Связано с отслеживанием глубоких
												 * реактивных зависимостей Svelte
												 */
												data[index] = {
													...data[index],
													isVisible
												};
											}}
										/>
									{/if}
								</div>

								<VahComponent
									content={viewedVahFile.content}
									viewSettings={{
										showPoints: panelOptions.points,
										useSmoothing: panelOptions.smooth,
										useMagnet: panelOptions.magnet
									}}
									onChangeViewPos={(vp) => {
										if (viewedVahFile.content.status !== 'success') return;
										viewedVahFile.content.viewPosition = vp;
									}}
								/>
							</div>
						{:else}
							<VahTableViewer fileName={viewedVahFile.name} content={viewedVahFile.content} />
						{/if}

						{#if panelOptions.settings}
							<Modal
								title="Настройки стилей"
								onEsc={cancelSettings}
								onClickOverlay={cancelSettings}
								onEnter={confirmSettings}
							>
								<VahSettings
									data={viewedVahFile.content.content.data}
									onConfirm={confirmSettings}
									onCancel={cancelSettings}
									onChangeLineStyle={(tableId, lineStyle) => {
										handleChangeTableStyle(tableId, { lineStyle });
									}}
									onChangeLineWidth={(tableId, lineWidth) => {
										handleChangeTableStyle(tableId, { lineWidth });
									}}
									onChangeLineColor={(tableId, color) => {
										handleChangeTableStyle(tableId, { color });
									}}
								/>
							</Modal>
						{/if}
					{:else}
						<ErrorComponent
							message={viewedVahFile.content.message}
							button="Закрыть файл"
							onClick={() => {
								closeFile(viewedVahFile.id);
							}}
						/>
					{/if}
				{/if}
			</div>
		{/if}
	{:else}
		<div class="input-wrapper">
			<FileInput
				accept={format}
				text="Поддерживаются файлы формата {format}"
				oninput={handleInput}
				multiple={true}
				example={getExampleVah()}
			/>
		</div>
	{/if}
</div>

<style>
	.vah-viewer {
		width: 100%;
		height: 100vh;
		max-height: 100vh;

		padding: 0 12px;

		display: flex;
		flex-direction: column;
	}

	.input-wrapper {
		width: 100%;
		height: 100%;

		padding: 26px;
	}

	.vah-content-container {
		width: 100%;
		height: 100%;

		display: grid;
		grid-template-rows: auto 1fr;
		grid-template-columns: 1fr;

		overflow: hidden;
	}

	.wrapper {
		position: relative;

		width: 100%;
		height: 100%;

		overflow: hidden;
	}

	.abs-container {
		position: absolute;
		right: 0;
		top: 0;

		width: 380px;

		display: flex;
		flex-direction: column;
		gap: 20px;
	}
</style>
