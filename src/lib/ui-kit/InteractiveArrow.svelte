<script lang="ts">
	import KeyboardArrowUp from '#lib/assets/icons/KeyboardArrowUp.svelte';
	import type { TUiSize } from '#lib/types/ui-types.ts';
	import Icon from './Icon.svelte';

	type TInteractiveArrowProps = {
		size: TUiSize;
		direction: 'up' | 'right' | 'down' | 'left';
	};

	const { size, direction }: TInteractiveArrowProps = $props();
</script>

<span class="interactive-arrow _dir-{direction}">
	<Icon {size}>
		<KeyboardArrowUp />
	</Icon>
</span>

<style>
	.interactive-arrow {
		display: block;

		transition: rotate 0.2s ease-in;

		&._dir-up {
			rotate: 0;
		}

		&._dir-right {
			rotate: 90deg;
		}

		&._dir-down {
			rotate: 180deg;
		}

		&._dir-left {
			rotate: 270deg;
		}
	}
</style>
