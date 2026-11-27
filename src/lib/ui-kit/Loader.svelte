<div class="loader-container">
	<span class="loader"></span>
</div>

<style>
    .loader-container {
        width: 100%;
        height: 100%;
        justify-items: center;
        align-content: center;
    }

	.loader {
		display: block;
		width: 100px;
		aspect-ratio: 1;

		border-radius: 50%;
		border: 4px solid;
		border-color: var(--pale-text-color) transparent;

		animation: rot 0.6s linear infinite;
	}

	@keyframes rot {
		from {
			rotate: 0;
		}

		to {
			rotate: 1turn;
		}
	}
</style>
