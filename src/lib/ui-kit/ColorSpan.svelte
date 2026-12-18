<script lang="ts">
	import type { TLineStyle } from '#lib/rza-instruments/core/Phasor/types.ts';

	type TColorSpanProps = {
		color: string;
		lineStyle: TLineStyle;
		lineWidth: number;
	};

	const { color, lineStyle, lineWidth }: TColorSpanProps = $props();
</script>

<span class="color-span" style:border-top="{lineWidth}px {lineStyle} {color}"></span>

<style>
	.color-span {
		display: block;
		width: 50px;
		border-top: 2px solid var(--pale-text-color);
	}
</style>
