<script>
	import Wrapper from './Wrapper.svelte';
	import { onMount } from 'svelte';
	
	export let stats;
	
	let currentSlide = 0;
	let slides = [];
	let sliderContainer;
	let dotContainer;
	
	// Touch handlers for mobile swipe
	let startX = 0;
	let startY = 0;
	
	// Calculate how many slides we need (2 cards per slide)
	$: totalSlides = Math.ceil(stats.length / 2);
	
	// Group stats into slides (2 per slide)
	$: slides = [];
	$: {
		for (let i = 0; i < stats.length; i += 2) {
			slides.push(stats.slice(i, i + 2));
		}
	}
	
	function goToSlide(index) {
		if (index >= 0 && index < totalSlides) {
			currentSlide = index;
			if (sliderContainer) {
				sliderContainer.style.transform = `translateX(-${index * 100}%)`;
			}
			updateDots();
		}
	}
	
	function updateDots() {
		if (dotContainer) {
			const dots = dotContainer.children;
			for (let i = 0; i < dots.length; i++) {
				dots[i].classList.toggle('active', i === currentSlide);
			}
		}
	}
	
	// Touch handlers for mobile swipe
	function handleTouchStart(e) {
		startX = e.touches[0].clientX;
		startY = e.touches[0].clientY;
	}
	
	function handleTouchEnd(e) {
		const endX = e.changedTouches[0].clientX;
		const endY = e.changedTouches[0].clientY;
		const diffX = startX - endX;
		const diffY = startY - endY;
		const threshold = 50;

		if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
			if (diffX > 0 && currentSlide < totalSlides - 1) {
				goToSlide(currentSlide + 1);
			} else if (diffX < 0 && currentSlide > 0) {
				goToSlide(currentSlide - 1);
			}
		}
	}
	
	onMount(() => {
		updateDots();
	});
</script>

<Wrapper className="p-none">
	<section class="counter-container">
		<div class="slider-wrapper">
			<div 
				class="slider" 
				bind:this={sliderContainer}
				ontouchstart={handleTouchStart}
				ontouchend={handleTouchEnd}
			>
				{#each slides as slide, i}
					<div class="slide">
						{#each slide as stat}
							<div class="stat-card">
								<img src={stat.icon} alt="badge" />
								<h4>{stat.count} <span>{stat.text}</span></h4>
							</div>
						{/each}
					</div>
				{/each}
			</div>
		</div>
		
		<!-- Dots navigation -->
		<div class="dots" bind:this={dotContainer}>
			{#each { length: totalSlides } as _, i}
				<button
				tabindex="0"
					class="dot {i === currentSlide ? 'active' : ''}"
					onclick={() => goToSlide(i)}
					aria-label={`Go to slide ${i + 1}`}
				></button>
			{/each}
		</div>
	</section>
</Wrapper>

<style>
	.counter-container {
		position: relative;
		width: 100%;
		padding-block: 2rem;
	}
	
	.slider-wrapper {
		width: 100%;
		overflow: hidden;
	}
	
	.slider {
		display: flex;
		transition: transform 0.3s ease;
		width: 100%;
	}
	
	.slide {
		flex: 0 0 100%;
		display: flex;
		justify-content: space-around;
		gap: 1rem;
		padding: 0 1rem;
		box-sizing: border-box;
	}
	
	.stat-card {
		width: 140px;
		height: 140px;
		position: relative;
		flex-shrink: 0;
		
		img {
			width: 100%;
			height: 100%;
			object-fit: contain;
		}
		
		h4 {
			position: absolute;
			display: none !important;
			height: 70px;
			width: 70px;
			background: #102051;
			border-radius: 50%;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			font-size: 1.4rem;
			line-height: 0.7;
			text-align: center;
			font-weight: 700;
			color: #fff;
			display: flex;
			align-items: center;
			flex-direction: column;
			justify-content: center;
			gap: 15px;
			
			span {
				font-size: 0.8rem;
				text-transform: uppercase;
			}
		}
	}
	
	.dots {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	
	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #ccc;
		border: none;
		padding: 0;
		cursor: pointer;
		transition: background 0.3s ease;
		
		&.active {
			background: #102051;
		}
	}
	
	/* Desktop styles - keep original grid layout */
	@media only screen and (min-width: 768px) {
		.counter-container {
			width: 85%;
			margin: 0 auto;
		}
		
		.slider-wrapper {
			overflow: visible;
		}
		
		.slider {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			gap: 4.38rem;
			transform: none !important;
		}
		
		.slide {
			display: contents; /* Remove slide wrapper in desktop */
		}
		
		.stat-card {
			width: 226px;
			height: 226px;
			
			h4 {
				height: 128px;
				width: 128px;
				font-size: 50px;
				
				span {
					font-size: 1.2rem;
				}
			}
		}
		
		.dots {
			display: none;
		}
	}
	
	/* Responsive adjustments */
	@media only screen and (min-width: 1100px) and (max-width: 1300px) {
		.slider {
			gap: 2rem;
		}
		
		.stat-card {
			width: 200px;
			height: 200px;
			
			h4 {
				height: 128px;
				width: 128px;
			}
		}
	}
	
	@media only screen and (min-width: 900px) and (max-width: 1099px) {
		.slider {
			gap: 2rem;
		}
		
		.stat-card {
			width: 170px;
			height: 170px;
			
			h4 {
				height: 96px;
				width: 97px;
				font-size: 1.7rem;
				
				span {
					font-size: 1rem;
				}
			}
		}
	}
	
	@media only screen and (min-width: 700px) and (max-width: 899px) {
		.slider {
			width: 100%;
			gap: 1rem;
		}
		
		.stat-card {
			width: 140px;
			height: 140px;
			
			h4 {
				height: 70px;
				width: 70px;
				font-size: 1.4rem;
				
				span {
					font-size: 0.8rem;
				}
			}
		}
	}
	
	@media only screen and (max-width: 550px) {
		:global(.p-none) {
			padding-inline: 0 !important;
		}
	}
</style>