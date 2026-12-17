<script lang="ts">
	import type { Snippet } from 'svelte';

	type TRadioSelectProps = {
		legend: string;
		children: Snippet;
	};

	const { legend, children }: TRadioSelectProps = $props();

	const uid = $props.id();
	const legendId = `${uid}-legend`;
</script>

<div class="radio-select" role="radiogroup">
	<span class="g-main-text _g-font-main radio__legend" id={legendId}>{legend}</span>
	<div class="select-list">
		{@render children()}
	</div>
</div>

<style>
	.radio-select {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 20px;

		user-select: none;
	}

    .select-list {
        display: flex;
        flex-direction: row;
        gap: 20px;
    }
</style>
