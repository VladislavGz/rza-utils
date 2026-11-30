<script lang="ts">
	import CloseSVG from '#lib/assets/icons/CloseSVG.svelte';
	import type { TTab } from '#lib/types/types.ts';
	import IconButton from './IconButton.svelte';

	type TTabProps = {
		tab: TTab;
		isActive: boolean;
		onClick: (id: string) => void;
		onClose: (id: string) => void;
	};

	const { tab, isActive, onClick, onClose }: TTabProps = $props();
</script>

<li class="tab-item {isActive ? '_active' : null}">
	<button
		onclick={() => {
			if (isActive) return;
			onClick(tab.id);
		}}
		class="g-minimal-text _g-font-main tab-btn {isActive ? '_active' : null}">{tab.name}</button
	>
	<div class="close-btn-container">
		<IconButton
			size="micro"
			onClick={() => {
				onClose(tab.id);
			}}
		>
			<CloseSVG />
		</IconButton>
	</div>
	<span class="separator"></span>
</li>

<style>
	.tab-item {
		position: relative;
		min-width: max-content;

		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 2px;

		.separator {
			display: block;
			height: 50%;
			width: 0;
			border-left: 1px solid var(--bg-main-color-p100);
		}

		&:hover {
			.separator {
				border-left-color: transparent;
			}

			.close-btn-container {
				display: block;
			}

			.tab-btn {
				background-color: var(--bg-main-color-p100);

				&::after {
					background: linear-gradient(90deg, transparent 0%, var(--bg-main-color-p100) 70%);
				}
			}
		}

		&._active {
			.separator {
				border-left-color: transparent;
			}

			.close-btn-container {
				display: block;
			}

			.tab-btn {
				background-color: var(--bg-main-color-p200);
				pointer-events: none;

				&::after {
					background: linear-gradient(90deg, transparent 0%, var(--bg-main-color-p200) 70%);
				}
			}
		}
	}

	.tab-btn {
		position: relative;
		padding: 8px 12px;
		border-radius: 8px;

		max-width: 180px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;

		&::after {
			content: '';
			display: block;
			position: absolute;
			right: 0;
			top: 0;
			width: 50%;
			height: 100%;
		}
	}

	.close-btn-container {
		display: none;
		position: absolute;
		right: 8px;
	}
</style>
