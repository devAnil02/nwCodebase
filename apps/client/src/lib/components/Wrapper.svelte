<!-- Wrapper component -->
<script>
	export let style;
	export let className;
</script>

<div class={`wrapper responsive ${className}`} {style}>
	<slot />
</div>

<style>
	@media (max-width: 1400px) {
		.responsive {
			padding-left: 2rem;
			padding-right: 2rem;
		}
	}

	@media (max-width: 768px) {
		.responsive {
			padding-left: 1.5rem;
			padding-right: 1.5rem;
		}
	}

	@media (max-width: 480px) {
		.responsive {
			padding-left: 1rem;
			padding-right: 1rem;
		}
	}
</style>
