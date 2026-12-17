<script lang="ts">
	import type {
		TTooltipData,
		TTooltipTriggerInfo,
		TTooltipPlacment
	} from '#lib/actions/tooltip/types.ts';

	type TTooltipProps = {
		data: TTooltipData;
	};

	let { data }: TTooltipProps = $props();

	let el = $state<HTMLSpanElement>();
	let x = $state(0);
	let y = $state(0);
	let placement = $state<Exclude<TTooltipPlacment, 'auto'>>('top');
	let positioned = $state(false);

	const GAP = 8;

	$effect(() => {
		void data.content;

		if (!data.visible || !data.trigger || !el) {
			positioned = false;
			return;
		}

		const tipRect = el.getBoundingClientRect();
		const result = pickPosition(data.trigger, tipRect);
		x = result.x;
		y = result.y;
		placement = result.placement;
		positioned = true;
	});

	function computePosition(
		trigger: TTooltipTriggerInfo,
		tip: DOMRect,
		p: Exclude<TTooltipPlacment, 'auto'>,
		offset: number
	) {
		switch (p) {
			case 'top':
				return {
					x: trigger.left + trigger.width / 2 - tip.width / 2,
					y: trigger.top - tip.height - offset
				};
			case 'bottom':
				return {
					x: trigger.left + trigger.width / 2 - tip.width / 2,
					y: trigger.bottom + offset
				};
			case 'left':
				return {
					x: trigger.left - tip.width - offset,
					y: trigger.top + trigger.height / 2 - tip.height / 2
				};
			case 'right':
				return {
					x: trigger.right + offset,
					y: trigger.top + trigger.height / 2 - tip.height / 2
				};
		}
	}

	function pickPosition(trigger: TTooltipTriggerInfo, tip: DOMRect) {
		const vp = { width: window.innerWidth, height: window.innerHeight };
		const offset = trigger.offset ?? GAP;
		const preferred = trigger.preferredPlacement;

		const all: Exclude<TTooltipPlacment, 'auto'>[] = ['top', 'bottom', 'right', 'left'];
		const order = preferred === 'auto' ? all : [preferred, ...all.filter((p) => p !== preferred)];

		// 1) пробуем все варианты по порядку — пока не влезет
		for (const p of order) {
			const pos = computePosition(trigger, tip, p, offset);
			const fits =
				pos.x >= 0 &&
				pos.y >= 0 &&
				pos.x + tip.width <= vp.width &&
				pos.y + tip.height <= vp.height;
			if (fits) return { ...pos, placement: p };
		}

		// 2) фоллбэк — предпочтительная позиция, обрезанная по viewport
		const fallbackPlacement: Exclude<TTooltipPlacment, 'auto'> =
			preferred === 'auto' ? 'top' : preferred;
		const pos = computePosition(trigger, tip, fallbackPlacement, offset);
		return {
			x: Math.max(GAP, Math.min(pos.x, vp.width - tip.width - GAP)),
			y: Math.max(GAP, Math.min(pos.y, vp.height - tip.height - GAP)),
			placement: fallbackPlacement
		};
	}
</script>

<span
	bind:this={el}
	id={data.id}
	class="g-tooltip-text _g-font-main tooltip"
	class:visible={data.visible && positioned}
	data-placement={placement}
	role="tooltip"
	style:left="{x}px"
	style:top="{y}px"
>
	{data.content}
</span>

<style>
	.tooltip {
        display: block;

		position: fixed;
		max-width: 280px;
		padding: 6px 10px;

		border-radius: 6px;
		background-color: var(--bg-tooltip-color-0);

		z-index: 9999;

		pointer-events: none;
		opacity: 0;
		visibility: hidden;

		transition:
			opacity 120ms ease-in,
			transform 120ms ease-in,
			visibility 120ms;
	}

	.tooltip.visible {
		opacity: 1;
		visibility: visible;
	}

	.tooltip::after {
		content: '';
		position: absolute;
		width: 0;
		height: 0;
		border: 7px solid transparent;
	}
    
	.tooltip[data-placement='top']::after {
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
		border-top-color: var(--bg-tooltip-color-0);
	}
    
	.tooltip[data-placement='bottom']::after {
		bottom: 100%;
		left: 50%;
		transform: translateX(-50%);
		border-bottom-color: var(--bg-tooltip-color-0);
	}

	.tooltip[data-placement='left']::after {
		left: 100%;
		top: 50%;
		transform: translateY(-50%);
		border-left-color: var(--bg-tooltip-color-0);
	}

	.tooltip[data-placement='right']::after {
		right: 100%;
		top: 50%;
		transform: translateY(-50%);
		border-right-color: var(--bg-tooltip-color-0);
	}
</style>
