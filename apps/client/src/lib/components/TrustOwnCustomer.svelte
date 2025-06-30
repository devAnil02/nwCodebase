<script>
	import { onMount } from 'svelte';
	import { formatDate } from '../../utils';
	import Wrapper from './Wrapper.svelte';

	export let data;

	let isMobile = false;
	let currentIndex = 0;
	let interval;
	let slidesPerView = 3; // initially 3
	let startX = 0;
	let endX = 0;
	
	function handleTouchStart(event) {
		startX = event.touches[0].clientX;
	}

	function handleTouchMove(event) {
		endX = event.touches[0].clientX;
	}
	function handleTouchEnd() {
		const deltaX = endX - startX;

		if (Math.abs(deltaX) > 50) {
			if (deltaX < 0 && currentIndex < totalSlides - 1) {
				currentIndex += 1;
			} else if (deltaX > 0 && currentIndex > 0) {
				currentIndex -= 1;
			}
		}
	}
	const testimonials = data.testimonials;
	const totalSlides = testimonials.length;

	// Setup responsiveness
	const checkMobile = () => {
		isMobile = window.innerWidth < 768;
		slidesPerView = isMobile ? 1 : 0;
		
	};

	// Auto slide
	const nextSlide = () => {
		currentIndex = (currentIndex + 1) % totalSlides;
	};

	// const startAutoPlay = () => {
	// 	if (isMobile) {
	// 		interval = setInterval(nextSlide, 3000);
	// 	}
	// };

	const stopAutoPlay = () => clearInterval(interval);

	onMount(() => {
		checkMobile();
		window.addEventListener('resize', checkMobile);
		// startAutoPlay();

		return () => {
			stopAutoPlay();
			window.removeEventListener('resize', checkMobile);
		};
	});
</script>

<section class="toc_container">
	<Wrapper>
		<section>
			<h1>{data.heading}</h1>
			<p>{data.sub_heading}</p>

			<div class="carousel-wrapper">
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					class="carousel-track"
					style={isMobile ? `transform: translateX(-${currentIndex * (100/slidesPerView)}%);` : ''}
					on:mouseenter={stopAutoPlay}
					on:mouseleave={startAutoPlay}
					on:touchstart={handleTouchStart}
					on:touchmove={handleTouchMove}
					on:touchend={handleTouchEnd}
				>
					{#each testimonials as t (t.id)}
						<!-- <div class="slide" style={isMobile ? 'flex: 0 0 100%;' : ''}> -->
						<div class="slide" style={`flex: 0 0 ${100 / slidesPerView}%;`}>
							<div class="card">
								<div class="top">
									<img src="Google.svg" alt="Google" />
									<span class="stars">
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
									</span>
									<span style="margin-left:auto;font-size:12px;color:gray">
										{formatDate(t.publishedAt)}
									</span>
								</div>
								<p class="line-clamp-4">{t.description}</p>
								<h5>{t.writer}</h5>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Dots -->
			{#if isMobile}
				<div class="pagination-dots">
					{#each testimonials as _, i}
						<span
							tabindex="0"
							role="button"
							on:click={() => (currentIndex = i)}
							on:keydown={(e) => e.key === 'Enter' && (currentIndex = i)}
							aria-label="Go to slide {i + 1}"
							class="dot {i === currentIndex ? 'active' : ''}"
						></span>
					{/each}
				</div>
			{/if}
		</section>
	</Wrapper>
</section>

<style>
	.toc_container {
		background-color: #f1f7ff;
		text-align: center;
	}
	.toc_container section:first-of-type {
		padding: clamp(2rem, 3.5vw, 3rem);
	}
	.toc_container h1 {
		font-size: clamp(28px, 3.5vw, 36px);
		color: var(--blue-color);
		font-weight: 500;
	}
	.toc_container p {
		font-size: clamp(16px, 2vw, 18px);
	}

	.carousel-wrapper {
		width: 100%;
		overflow: hidden;
	}

	.carousel-track {
		transition: transform 0.5s ease-in-out;
		column-count: 3;
		column-gap: 1em;
		padding: 1em;
	}

	.slide {
		display: inline-block;
		width: 100%;
		box-sizing: border-box;
		break-inside: avoid;
		margin-top: 1rem;
		/* border: 1px solid violet; */
	}

	.card {
		padding: 20px;
		background: white;
		border-radius: 16px;
		box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
		text-align: left;
		border: 1px solid #ccc;
		width: 100%;
	}
	.top {
		display: flex;
		gap: 10px;
		margin-bottom: 8px;
	}
	.top img {
		width: 17px;
		height: 17px;
	}
	.stars {
		color: #fbc02d;
	}
	.card p {
		font-size: var(--font-size-14) !important;
		color: #111;
	}
	.card h5 {
		font-size: var(--font-size-16);
		color: #111;
		margin-top: 1.2rem;
	}

	/* Dots for mobile */
	.pagination-dots {
		display: flex;
		justify-content: center;
		gap: 8px;
		margin-top: 1rem;
	}
	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background-color: #ccc;
		cursor: pointer;
	}
	.dot.active {
		background-color: #1a73e8;
	}


	 @media (min-width: 768px) and (max-width: 1024px) {
		.carousel-track {
			column-count: 2;
		}
	}

	@media only screen and (max-width: 767px) {
		h1 {
			font-size: var(--font-size-26) !important;
		}
		p {
			font-size: var(--font-size-14);
		}
		.card{
			height: 100%;
			width: 100%;
		}
		.line-clamp-4 {
			display: -webkit-box;
			-webkit-line-clamp: 5;
			-webkit-box-orient: vertical;
			overflow: hidden;
		}
		.carousel-track {
			display: flex;
			width: 100%;
			padding: 0em;
			gap: 0em;

		}
		.toc_container section:first-of-type {
			padding: 0.5rem 0.5rem 0.5rem;
		}
	}
</style>
