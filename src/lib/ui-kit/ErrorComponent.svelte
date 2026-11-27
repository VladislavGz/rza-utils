<script lang="ts">
	import ConstructionSVG from '#lib/assets/icons/ConstructionSVG.svelte';
	import ErrorSVG from '#lib/assets/icons/ErrorSVG.svelte';
	import type { TFont } from '#lib/types/ui-types.ts';
	import Icon from './Icon.svelte';

	type TErrorComponentProps = {
		font?: TFont;
		icon?: 'error' | 'dev';
		button?: string | null;
		onClick?: (() => void) | null;
		message: string;
	};

	const {
		font = 'main',
		icon = 'error',
		button = null,
		onClick = null,
		message
	}: TErrorComponentProps = $props();
</script>

<div class="error">
	<Icon color="main" size="large">
		{#if icon === 'dev'}
			<ConstructionSVG />
		{:else}
			<ErrorSVG />
		{/if}
	</Icon>
	<p class="g-main-text message _g-font-{font}">{message}</p>
	{#if button}
		<button class="g-main-text _g-font-main button" onclick={onClick}>
			{button}
		</button>
	{/if}
</div>

<style>
	.error {
		width: 100%;
		height: 100%;
		padding: 12px;

		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 20px;
	}

	.message {
		text-align: center;
	}

	.button {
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
</style>
