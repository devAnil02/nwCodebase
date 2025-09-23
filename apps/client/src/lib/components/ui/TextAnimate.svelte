<script>
	export let texts = [];
	let currentIndex = 0;

	function nextText() {
		currentIndex = (currentIndex + 1) % texts.length;
	}
	// Automatically cycle through texts every 3 seconds
	import { onMount } from 'svelte';
	onMount(() => {
		const interval = setInterval(nextText, 3000);
		return () => clearInterval(interval);
	});
</script>

<div class="carousel">
	{#each texts as text, index}
		<div
			class="text"
			class:active={index === currentIndex}
			class:exit={index === (currentIndex - 1 + texts.length) % texts.length}
		>
			{text}
		</div>
	{/each}
</div>

<style>
	.carousel {
		position: relative;
		height: fit-content;
		min-height: 64px;
		overflow: hidden;
	}

	.text {
		position: absolute;
		/* width: 100%; */
		text-align: left;
		top: 100%;
		opacity: 0;
		transition: opacity 0.5s ease-in-out;
	}

	.text.active {
		animation: bounceIn 0.5s ease-in-out forwards;
		animation-delay: 0.5s; /* Delay the entry animation */
	}

	.text.exit {
		animation: bounceOut 0.5s ease-in-out forwards;
	}

	@keyframes bounceIn {
		0% {
			top: 100%;
			opacity: 0;
		}
		60% {
			top: -10%;
			opacity: 1;
		}
		80% {
			top: 5%;
		}
		100% {
			top: 0;
			opacity: 1;
		}
	}

	@keyframes bounceOut {
		0% {
			top: 0;
			opacity: 1;
		}
		20% {
			top: 5%;
			opacity: 1;
		}
		40% {
			top: -10%;
			opacity: 1;
		}
		100% {
			top: -100%;
			opacity: 0;
		}
	}

	@media only screen and (max-width: 1025px) {
		.carousel {
			width: 100%;
		}
		.text {
			text-wrap: nowrap;
			width: 100%;
		}
	}
</style>
