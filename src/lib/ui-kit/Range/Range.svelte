<script lang="ts">
	import { mapValue } from '#lib/utils/mapValue.ts';

	type TRangeProps = {
		legend: string;
		value: number;
		min?: number;
		max?: number;
		step?: number;
		onChange: (value: number) => void;
	};

	const { legend, value, min = 0, max = 10, step = 1, onChange }: TRangeProps = $props();
	const uid = $props.id();

	const sliderThumbSize = 20;
	const halfThumb = 0.5 * sliderThumbSize;

	let rangeWidth = $state<number>(0);
	let pointerWidth = $state<number>(0);
	const pointerPos = $derived.by(() => {
		const p = mapValue(value, min, max, halfThumb, rangeWidth - halfThumb) - 0.5 * pointerWidth;
		if (p < 0) return 0;
		if (p + pointerWidth > rangeWidth) return rangeWidth - pointerWidth;
		return p;
	});
</script>

<div class="range">
	<label class="g-main-text _g-font-main legend" for={uid}>{legend}</label>
	<div class="input-container">
		<input
			bind:clientWidth={rangeWidth}
			id={uid}
			class="range-input"
			type="range"
			{value}
			{step}
			{min}
			{max}
			oninput={(e) => {
				const target = e.target as HTMLInputElement;
				onChange(Number(target.value));
			}}
		/>
		<span
			bind:offsetWidth={pointerWidth}
			style:translate={`${pointerPos}px 0`}
			class="g-main-text _g-font-main pointer">{value}</span
		>
	</div>
</div>

<style>
	.range {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;

		user-select: none;
	}

	.input-container {
		width: 100%;
	}

	.range-input {
		appearance: none;

		display: block;
		width: 100%;
		background-color: transparent;

		cursor: pointer;

		&::-webkit-slider-runnable-track {
			height: 12px;

			border-radius: 6px;
			background-color: var(--bg-main-color-0);
		}

		&::-webkit-slider-thumb {
			appearance: none;
			height: 20px;
			aspect-ratio: 1;

			border-radius: 50%;
			background: var(--bg-accent-color-0);
			margin-top: -4px;
		}

		&:focus-visible {
			outline: none;
		}

		&:focus-visible::-webkit-slider-thumb {
			outline: 2px solid var(--main-text-color);
		}
	}

	.pointer {
		display: inline-block;
		margin-top: 10px;
		padding: 10px 18px;

		border-radius: 8px;
		background-color: var(--bg-main-color-0);

		translate: -10px 0;
	}
</style>
