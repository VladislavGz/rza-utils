<script lang="ts">
	type TInfoFieldProps = {
		title: string;
		value: string;
	};

	const { title, value }: TInfoFieldProps = $props();
</script>

<p class="g-main-text _g-font-main info-field">{title} <span class="value">{value}</span></p>

<style>
	.info-field {
		width: max-content;
	}

	.value {
		margin-left: 8px;
		display: inline-block;
		padding: 6px 10px;

		border-radius: 10px;
		background-color: var(--bg-base-color);
	}
</style>
