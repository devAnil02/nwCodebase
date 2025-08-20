<script>
	import LandingOne from './LandingOne.svelte';
	import LandingTwo from './LandingTwo.svelte';
	import { onMount } from 'svelte';

	export let hero;

	let currentIndex = 0;
	let interval;
	const slides = [LandingOne, LandingTwo];

	// onMount(() => {
	// 	interval = setInterval(() => {
	// 		currentIndex = (currentIndex + 1) % slides.length;
	// 	}, 10000);

	// 	return () => clearInterval(interval);
	// });

	function goToSlide(index) {
		clearInterval(interval);
		currentIndex = index;
		// Restart auto-sliding
		interval = setInterval(() => {
			currentIndex = (currentIndex + 1) % slides.length;
		}, 20000);
	}
</script>

<!-- Slider container -->
<div class="slider-container">
	<div class="slider-track" style="transform: translateX({-currentIndex * 100}vw);">
		<div class="slide">
			<LandingOne {hero} />
		</div>
		<div class="slide">
			<LandingTwo {hero} />
		</div>
	</div>

	<!-- Dot indicators -->
	<div class="dots-container">
		{#each slides as _, index}
			<button 
				class="dot {currentIndex === index ? 'active' : ''}" 
				on:click={() => goToSlide(index)}
				aria-label={`Go to slide ${index + 1}`}
			>
			</button>

		{/each}
	</div>
</div>

<!-- Banner -->
<section class="bar-banner">
	<div class="wrapper">
		<p>FTC Returned $350 Million to Consumers who were scammed in 2024</p>
	</div>
</section>

<style>
	.slider-container {
		overflow: hidden;
		width: 100%;
		position: relative;
		max-height: 580px;
	}

	.slider-track {
		display: flex;
		transition: transform 0.6s ease-in-out;
		width: 200%; /* 2 slides */
	}

	.slide {
		width: 100vw;
		flex-shrink: 0;
		overflow: hidden;
		min-height: 580px;
		max-height: 70vh;
	}

	.dots-container {
		position: absolute;
		bottom: 20px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		gap: 10px;
		z-index: 10;
	}

	.dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background-color: rgba(255, 255, 255, 0.5);
		border: none;
		cursor: pointer;
		padding: 0;
		transition: background-color 0.3s;
	}

	.dot.active {
		background-color: white;
	}

	.bar-banner {
		background-color: var(--primary-color);
		text-align: center;
	}

	.bar-banner p {
		font-size: var(--font-size-32);
		color: #fff;
		margin: 0;
	}

	@media (max-width: 1024px) {
		.bar-banner p {
			font-size: var(--font-size-18);
		}
	}
	@media (max-width: 768px) {
		.slide {
			min-height: 550px;
			max-height: 70vh;
		}
	}
	@media (max-width: 569px) {
		.slide {
			min-height: 500px;
			max-height: 70vh;
		}
		.bar-banner  p{
			font-size: var(--font-size-14) !important;
		}
		.dots-container {
			bottom: 10px;
		}
		.dot {
			width: 8px;
			height: 8px;
		}
	}

	.wrapper {
		gap: 1.38rem;
		padding-left: 1.38rem;
		padding: 1rem !important;
	}
</style>