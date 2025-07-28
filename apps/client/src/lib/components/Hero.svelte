<script>
	import LandingOne from './LandingOne.svelte';
	import LandingTwo from './LandingTwo.svelte';
	import { onMount } from 'svelte';

	export let hero;

	let currentIndex = 0;
	let interval;
	const slides = [LandingOne, LandingTwo];
	
	// Variables for touch handling
	let startX = 0;
	let currentX = 0;
	let isDragging = false;
	let sliderTrack;

	onMount(() => {
		interval = setInterval(() => {
			currentIndex = (currentIndex + 1) % slides.length;
		}, 10000);

		return () => clearInterval(interval);
	});
	
	function handleTouchStart(e) {
		clearInterval(interval); // Stop auto-sliding when user interacts
		isDragging = true;
		startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
		currentX = -currentIndex * 100;
		sliderTrack.style.transition = 'none';
	}
	
	function handleTouchMove(e) {
		if (!isDragging) return;
		const x = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
		const diff = x - startX;
		const newPosition = currentX + (diff / window.innerWidth) * 100;
		
		// Prevent sliding beyond the first/last slide
		if ((currentIndex === 0 && newPosition > 0) || 
			(currentIndex === slides.length - 1 && newPosition < -currentIndex * 100)) {
			return;
		}
		
		sliderTrack.style.transform = `translateX(${newPosition}vw)`;
	}
	
	function handleTouchEnd(e) {
		if (!isDragging) return;
		isDragging = false;
		
		const x = e.type === 'touchend' ? e.changedTouches[0].clientX : e.clientX;
		const diff = x - startX;
		
		sliderTrack.style.transition = 'transform 0.6s ease-in-out';
		
		// Determine if we should switch slides based on drag distance
		if (Math.abs(diff) > window.innerWidth * 0.2) { // 20% of screen width threshold
			if (diff > 0 && currentIndex > 0) {
				currentIndex--;
			} else if (diff < 0 && currentIndex < slides.length - 1) {
				currentIndex++;
			}
		}
		
		sliderTrack.style.transform = `translateX(${-currentIndex * 100}vw)`;
		
		// Restart auto-sliding
		interval = setInterval(() => {
			currentIndex = (currentIndex + 1) % slides.length;
		}, 10000);
	}
</script>

<!-- Slider container -->
<div class="slider-container"
	on:touchstart={handleTouchStart}
	on:touchmove={handleTouchMove}
	on:touchend={handleTouchEnd}
	on:mousedown={handleTouchStart}
	on:mousemove={handleTouchMove}
	on:mouseup={handleTouchEnd}
	on:mouseleave={handleTouchEnd}>
	<div class="slider-track" bind:this={sliderTrack} style="transform: translateX({-currentIndex * 100}vw);">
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
		overflow: hidden;
		width: 100%;
		position: relative;
		cursor: grab;
	}

	.slider-container:active {
		cursor: grabbing;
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
		.bar-banner{
			display: none;
		}
	}

	.wrapper {
		gap: 1.38rem;
		padding-left: 1.38rem;
	}
</style>