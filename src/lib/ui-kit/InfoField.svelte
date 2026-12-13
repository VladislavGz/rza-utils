<script lang="ts">
	type TInfoFieldProps = {
		title: string;
		value: string;
	};

	const { title, value }: TInfoFieldProps = $props();
</script>

<div class="info-field">
    <p class="g-main-text _g-font-main info-field-text title">{title}</p>
    <p class="g-main-text _g-font-main info-field-text value">{value}</p>
</div>

<style>
	.info-field {
        width: 100%;

		display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;

	}

    .title {
        width: max-content;
        white-space: nowrap;
    }

    .value {
        padding: 8px 18px;

        overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

        border-radius: 10px;
        background-color: var(--bg-base-color);
    }
</style>
