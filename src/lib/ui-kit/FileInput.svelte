<script lang="ts">
	import type { FormEventHandler } from 'svelte/elements';
	import Icon from './Icon.svelte';
	import DownloadSVG from '#lib/assets/icons/DownloadSVG.svelte';

	type TFileInputProps = {
		text?: string | null;
		accept?: string;
		multiple?: boolean;
		example?: File | null;
		oninput: (files: File[]) => void;
	};

	const {
		accept,
		text = null,
		multiple = false,
		example = null,
		oninput
	}: TFileInputProps = $props();

	const handleInputFile: FormEventHandler<HTMLInputElement> = (e) => {
		const input = e.target as HTMLInputElement;
		const files = input.files;
		if (!files || !files.length) return;
		oninput(Array.from(files));
	};

	let dragState: boolean = $state(false);

	const handleDragOver = (e: DragEvent) => {
		e.preventDefault();
		dragState = true;
	};

	const handleDragLeave = () => {
		dragState = false;
	};

	const handleDrop = (e: DragEvent) => {
		e.preventDefault();
		if (!e.dataTransfer?.files.length) return;
		oninput(Array.from(e.dataTransfer.files));
	};

	const handleOpenExample = () => {
		if (!example) return;
		oninput([example]);
	};
</script>

<form class="input-file-container">
	<label
		ondragover={handleDragOver}
		ondragleave={handleDragLeave}
		ondrop={handleDrop}
		class="dropzone {dragState ? '_drag' : null}"
		for="real-input"
	>
		<Icon size="large">
			<DownloadSVG />
		</Icon>
		<span class="g-main-text _g-font-main drop-text">Перетащите один или несколько файлов сюда</span
		>
		{#if text}
			<span class="g-main-text _g-font-main drop-text">{text}</span>
		{/if}
	</label>
	<div class="bottom-panel-wrapper">
		<div class="bottom-panel">
			<span class="g-main-text _g-font-main">или</span>
			<label class="input-label" for="real-input">
				<span class="g-main-text _g-font-main label-button">Выбрать в каталоге</span>
			</label>
		</div>
		{#if example}
			<div class="bottom-panel">
				<span class="g-main-text _g-font-main">или</span>
				<button
                    type="button"
					class="g-main-text _g-font-main label-button"
					onclick={handleOpenExample}>Открыть пример</button
				>
			</div>
		{/if}
	</div>

	<input oninput={handleInputFile} id="real-input" class="input" type="file" {accept} {multiple} />
</form>

<style>
	.input-file-container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 20px;

		width: 100%;
		height: 100%;
	}

	.dropzone {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 20px;

		width: 100%;
		height: 100%;

		border-radius: 20px;
		border: 2px dashed var(--bg-main-color-p100);

		transition: background-color 0.1s ease-in;

		&._drag {
			background-color: var(--bg-main-color-n100);
		}

		&:hover {
			background-color: var(--bg-main-color-n100);
		}
	}

	.drop-text {
		pointer-events: none;
	}

	.bottom-panel-wrapper {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.bottom-panel {
		display: flex;
		flex-direction: row;
		justify-content: end;
		align-items: center;
		gap: 10px;
	}

	.label-button {
		display: block;
		width: 180px;
		height: 40px;
		align-content: center;

		text-align: center;
		border-radius: 20px;
		background-color: var(--bg-main-color-0);

		transition: background-color 0.1s ease-in;
		cursor: pointer;

		&:hover {
			background-color: var(--bg-main-color-p100);
		}
	}

	.input {
		display: none;
	}
</style>
