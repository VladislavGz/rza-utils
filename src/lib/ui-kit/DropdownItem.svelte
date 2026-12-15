<script lang="ts">
	import type { Snippet } from 'svelte';

	type TDropdownItemProps = {
        onSelect: () => void;
		children: Snippet;
	};

	const { onSelect, children }: TDropdownItemProps = $props();
</script>

<button type="button" class="dropdown-item" onclick={onSelect}>
	{@render children()}
</button>

<style>
    .dropdown-item {
        width: 100%;
        height: 48px;

        cursor: pointer;

        &:hover {
            background-color: var(--bg-main-color-p100);
        }
    }
</style>
