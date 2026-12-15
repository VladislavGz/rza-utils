<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import Title from './Title.svelte';
	import IconButton from './IconButton.svelte';
	import CloseSVG from '#lib/assets/icons/CloseSVG.svelte';

	type TModalProps = {
		title: string;
        onEnter?: () => void;
		onEsc?: () => void;
		onClickOverlay?: () => void;
		onClickClose?: () => void;
		children: Snippet;
	};

	const { title, onEnter, onEsc, onClickOverlay, onClickClose, children }: TModalProps = $props();

    const handleClickOverlay = (e: MouseEvent) => {
        const trg = e.target as HTMLElement;
        if (!trg.classList.contains('modal-overlay')) return;
        onClickOverlay && onClickOverlay();
    }

	onMount(() => {
		const handleEsc = (e: KeyboardEvent) => {
            e.preventDefault();
            e.stopPropagation();

			if (e.key === 'Escape') {
                onEsc && onEsc();
                return;
            }

            if (e.key === 'Enter') {
                onEnter && onEnter();
            }
		};

		window.addEventListener('keydown', handleEsc);
		return () => {
			window.removeEventListener('keydown', handleEsc);
		};
	});
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="modal-overlay" onclick={handleClickOverlay}>
	<div class="modal">
		<div class="modal-header">
			<Title level={2}>{title}</Title>
			{#if onClickClose}
				<div class="close-btn-container">
					<IconButton size="small" mode="normal" onClick={onClickClose}>
						<CloseSVG />
					</IconButton>
				</div>
			{/if}
		</div>
		{@render children()}
	</div>
</div>

<style>
	.modal-overlay {
		position: fixed;
		inset: 0;
		z-index: 1;

		display: flex;
		justify-content: center;
		align-items: center;

        background-color: rgba(50, 55, 65, 0.45);
		backdrop-filter: blur(2px);
	}

	.modal {
        position: relative;

		padding: 26px;

        display: flex;
        flex-direction: column;
        gap: 26px;

		border-radius: 26px;
		background-color: var(--bg-base-color);
	}

    .close-btn-container {
        position: absolute;
        right: 26px;
        top: 26px;
    }
</style>
