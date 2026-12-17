<script lang="ts">
	import { COLORS } from '#lib/rza-instruments/vah-viewer/utils/COLORS.ts';

	type TColorSelectProps = {
		legend: string;
		activeColor: string;
		onSelect: (color: string) => void;
	};

	const { legend, activeColor, onSelect }: TColorSelectProps = $props();

	const uid = $props.id();
	const legendId = `${uid}-legend`;
</script>

<div class="color-select" role="radiogroup">
	<span class="g-main-text _g-font-main radio__legend" id={legendId}>{legend}</span>
	<div class="select-list">
		{#each COLORS as color}
			<label class="color-radio-item {activeColor === color ? '_active' : null}">
				<input
					class="g-visually-hidden"
					type="radio"
					checked={activeColor === color}
					onchange={() => {
						onSelect(color);
					}}
				/>
                <span style:background={color} class="_color"></span>
			</label>
		{/each}
	</div>
</div>

<style>
	.color-select {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;

		user-select: none;
	}

	.select-list {
		display: flex;
		flex-direction: row;
        flex-wrap: wrap;
		gap: 8px;   
	}

    .color-radio-item {
		width: 42px;
		aspect-ratio: 1;
        padding: 6px;

        border-radius: 12px;
		cursor: pointer;

		&:hover {
            outline: 3px solid var(--pale-text-color);
		}

		&._active {
			pointer-events: none;
			outline: 3px solid var(--main-text-color);
		}
	}

    ._color {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 7px;
    }
</style>
