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
</div>

<!-- Banner -->
<section class="bar-banner">
	<div class="wrapper">
		<p>FTC Returned $350 Million to Consumers who were scammed in 2024</p>
	</div>
</section>

<style>	
	.slider-container {
		/* margin-top:6rem; */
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

	.bar-banner {
		background-color: var(--primary-color);
		text-align: center;
		/* margin-top: -1rem; */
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
			/* max-height: fit-content; */
		}
	}
	@media (max-width: 569px) {
		.slide {
			min-height: 500px;
			max-height: 70vh;
			/* max-height: fit-content; */
		}
		.bar-banner{
			display: none;
		}
	}

	.wrapper {
		gap: 1.38rem;
		padding-left: 1.38rem;
	}
</style>
