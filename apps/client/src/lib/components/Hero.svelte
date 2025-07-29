<script>
	import LandingOne from './LandingOne.svelte';
	import LandingTwo from './LandingTwo.svelte';
	import { onMount } from 'svelte';

	export let hero;

	let currentIndex = 0;
	let interval;
	const slides = [LandingOne, LandingTwo];

	onMount(() => {
		interval = setInterval(() => {
			currentIndex = (currentIndex + 1) % slides.length;
		}, 10000);

		return () => clearInterval(interval);
	});

	function switchSlide() {
		clearInterval(interval);
		currentIndex = (currentIndex + 1) % slides.length;
		// Restart auto-sliding
		interval = setInterval(() => {
			currentIndex = (currentIndex + 1) % slides.length;
		}, 10000);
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

	<!-- Navigation button -->
	<button class="slide-button" on:click={switchSlide}>
		<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			{#if currentIndex === 0}
				<!-- Right arrow -->
				<path
					d="M5 12H19M19 12L12 5M19 12L12 19"
					stroke="white"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			{:else}
				<!-- Left arrow -->
				<path
					d="M19 12H5M5 12L12 5M5 12L12 19"
					stroke="white"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			{/if}
		</svg>
	</button>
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
		min-height: 620px;
		max-height: 70vh;
	}

	.slide-button {
		position: absolute;
		bottom: 20px;
		right: 20px;
		display: flex;
		align-items: center;
		padding: 0.3rem 0.6rem;
		background-color: var(--primary-color);
		color: white;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		z-index: 10;
		transition: background-color 0.3s;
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
		.bar-banner {
			display: none;
		}
		.slide-button {
			bottom: 10px;
			right: 10px;
			padding: 0.2rem 0.4rem;
			font-size: var(--font-size-12);
		}
	}

	.wrapper {
		gap: 1.38rem;
		padding-left: 1.38rem;
	}
</style>
