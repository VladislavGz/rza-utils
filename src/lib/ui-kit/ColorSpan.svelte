<script lang="ts">
	import type { TLineStyle } from "#lib/rza-instruments/core/Phasor/types.ts";

	type TColorSpanProps = {
		color: string;
        style: TLineStyle;
	};

	const { color, style }: TColorSpanProps = $props();

	const attachColor = (span: HTMLSpanElement) => {
		span.style.borderTopColor = color;
        span.style.borderTopStyle = style;
	};
</script>

<span {@attach attachColor} class="color-span"></span>

<style>
	.color-span {
		display: block;
		width: 50px;
		border-top: 2px solid var(--pale-text-color);
	}
</style>
