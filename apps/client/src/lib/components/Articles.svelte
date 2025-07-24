
<script>
	import { onMount } from 'svelte';
	import { formatDate } from '../../utils';
	export let data;
	const articles = data.blogs;

	let currentIndex = 0;
	let slidesPerView = 3;
	let mobileView = false;
	let sliderWidth = 0;
	let sliderContainer;
	let startX = 0;
	let startY = 0;
	let endX = 0;
	let endY = 0;

	function handleTouchStart(event) {
		startX = event.touches[0].clientX;
		startY = event.touches[0].clientY;
	}

	function handleTouchMove(event) {
		endX = event.touches[0].clientX;
		endY = event.touches[0].clientY;
	}

	function handleTouchEnd() {
		const deltaX = endX - startX;
		const deltaY = endY - startY;

		// If vertical movement is more than horizontal, allow scroll
		if (Math.abs(deltaY) > Math.abs(deltaX)) return;

		if (Math.abs(deltaX) > 50) {
			if (deltaX < 0 && currentIndex < articles.length - slidesPerView) {
				currentIndex += 1;
			} else if (deltaX > 0 && currentIndex > 0) {
				currentIndex -= 1;
			}
		}
	}

	// Calculate total pages for dots
	const totalPages = Math.ceil(articles.length / slidesPerView);

	// Handle responsive behavior
	const checkMobile = () => {
		mobileView = window.innerWidth < 768;
		slidesPerView = mobileView ? 1 : 3;
	};

	// Navigation functions
	const goToSlide = (index) => {
		currentIndex = index;
	};

	const nextSlide = () => {
		console.log(articles.length - slidesPerView)
		if (currentIndex < articles.length - slidesPerView) {
			currentIndex += 1;
		}
	};

	const prevSlide = () => {
		if (currentIndex > 0) {
			currentIndex -= 1;
		}
	};

	// Auto-play functionality
	let interval;

	// const startAutoPlay = () => {
	//   interval = setInterval(() => {
	// 	if (currentIndex >= articles.length - slidesPerView) {
	// 	  goToSlide(0);
	// 	} else {
	// 	  nextSlide();
	// 	}
	//   }, 3000);
	// };

	const stopAutoPlay = () => {
		clearInterval(interval);
	};

	// Initialize slider
	onMount(() => {
		checkMobile();
		window.addEventListener('resize', checkMobile);
		//   startAutoPlay();

		return () => {
			window.removeEventListener('resize', checkMobile);
			stopAutoPlay();
		};
	});
</script>

<div class="wrapper">
	<div class="articles-header">
		<h2>{data.heading}</h2>
		<p>{data.sub_heading}</p>
	</div>

	<div class="slider-container" bind:this={sliderContainer}>
		<!-- <button
			aria-label="Previous article"
			class="nav-button prev"
			on:click={prevSlide}
			disabled={currentIndex === 0}
		>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
				<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
			</svg>
		</button> -->

		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="slider-track"
			style={`transform: translateX(-${currentIndex * (100 / slidesPerView)}%)`}
			on:mouseenter={stopAutoPlay}
			on:touchstart={handleTouchStart}
			on:touchmove={handleTouchMove}
			on:touchend={handleTouchEnd}
			aria-hidden="true"
		>
			{#each articles as article}
				<a
					href={`/online-safety/${article.slug}`}
					class="article-card"
					style="width: {mobileView ? '100%' : `${100 / slidesPerView}%`};"
				>
					<div class="article-image">
						<img src={article.thumbnail} alt="Article thumbnail" />
						<span class="article-tag">LATEST NEWS</span>
						<span class="article-arrow">
							<img src="./right-arrow-up.webp" alt="arrow" />
						</span>
					</div>
					<div class="article-content">
						<h3>{article.title}</h3>
						<div class="article-meta">BY {article.writer} | {formatDate(article.publishedAt)}</div>
						<p>{article.description}</p>
					</div>
				</a>
			{/each}
		</div>

		<!-- <button
			class="nav-button next"
			on:click={nextSlide}
			disabled={currentIndex >= articles.length - slidesPerView}
			aria-label="Next article"
		>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
				<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
			</svg>
		</button> -->
	</div>

	<div class="pagination-dots">
		{#each Array(Math.ceil(articles.length / slidesPerView)) as _, i}
			<button
				class="dot {currentIndex === i ? 'active' : ''}"
				on:click={() => goToSlide(i)}
				aria-label="Go to slide {i + 1}"
			></button>
		{/each}
	</div>
</div>

<style>
	.wrapper {
		margin-bottom: 2rem;
	}
	/* .article-section {
	  padding: 3.75rem 0;
	} */
	.articles-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.articles-header h2 {
		color: #1a73e8;
		font-size: clamp(28px, 3.5vw, 36px);
		font-weight: normal;
		margin: 0;
	}

	.articles-header p {
		color: #858585;
		font-size: 1.2rem;
	}

	.slider-container {
		position: relative;
		margin-bottom: 2.5rem;
		overflow: hidden;
		width: 100%;
	}

	.slider-track {
		display: flex;
		transition: transform 0.5s ease-in-out;
		cursor: grab;
	}

	.article-card {
		flex-shrink: 0;
		padding: 0 0.5rem;
		box-sizing: border-box;
	}

	.article-image {
		position: relative;
		overflow: hidden;
		/* border-radius: 8px; */
		margin-bottom: 1rem;
	}

	.article-image img {
		width: 100%;
		height: 200px;
		object-fit: cover;
		display: block;
		transition: transform 0.3s ease;
	}

	.article-card:hover .article-image img {
		transform: scale(1.05);
	}

	.article-tag {
		position: absolute;
		bottom: 0;
		left: 0;
		background-color: #1a73e8;
		color: white;
		padding: 0.5rem 1.2rem;
		font-size: var(--font-size-14);
		font-weight: 500;
	}
	.article-arrow {
		position: absolute;
		bottom: 0;
		right: 0;
		background-color: black;
		color: white;
		padding: 0.5rem;
		width: 40px;
		display: grid;
		place-content: center;
		height: 40px;
		font-size: var(--font-size-14);
		font-weight: 500;

		img {
			height: 20px;
			width: 20px;
		}
	}

	.article-content h3 {
		font-size: 1.25rem;
		margin: 0 0 0.5rem;
		color: #000;
		line-height: 1.4;
	}

	.article-meta {
		font-size: 0.8rem;
		color: #858585;
		margin-bottom: 0.75rem;
		border-bottom: 1px solid rgba(133, 133, 133, 0.5);
		padding-bottom: 1rem;
	}

	.article-content p {
		font-size: 1rem;
		color: #858585;
		line-height: 1.6;
		margin: 0;
	}

	/* .nav-button {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background-color: white;
		border: none;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
		cursor: pointer;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
	} */

	/* .nav-button:hover {
		background-color: #f5f5f5;
	}

	.nav-button:disabled {
		opacity: 0.9;
		background-color: var(--secondary-color) !important;
		cursor: not-allowed;
	}

	.nav-button.prev {
		left: 10px;
	}

	.nav-button.next {
		right: 10px;
	}

	.nav-button svg {
		fill: #333;
	} */

	.pagination-dots {
		display: flex;
		justify-content: center;
		gap: 0.5rem;
		margin-top: 1.5rem;
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background-color: #ddd;
		border: none;
		padding: 0;
		cursor: pointer;
		transition: background-color 0.3s ease;
	}

	.dot.active {
		background-color: #1a73e8;
	}

	@media only screen and (max-width: 1023px) {
		.article-card {
			padding: 0 0.5rem;
		}
	}

	@media only screen and (max-width: 767px) {
		/* .article-section {
		padding: 0.75rem 1rem;
	  } */
		h2 {
			font-size: var(--font-size-26) !important;
			font-weight: 600 !important;
		}
		p {
			font-size: var(--font-size-14) !important;
			font-weight: 500;
			color: #111111 !important;
		}
		.article-card {
			flex-shrink: 0;
			box-sizing: border-box;
			width: 100%;
		}
		.article-content {
			padding: 0 0.5rem;
			p {
				color: #858585 !important;
				font-size: var(--font-size-12);
				font-weight: 400;
			}
		}
		.article-tag {
			padding: 0.625rem 2.125rem 0.625rem 1.188rem;
			font-size: 1rem;
		}
		.article-content h3 {
			font-size: var(--font-size-18);
			color: #121212;
		}
		.article-meta {
			font-size: var(--font-size-12);
			padding-bottom: 0.375rem;
			border-bottom: 1px solid #85858580;
		}
		/* .nav-button {
			display: none;
		} */
		.dot {
			width: 12px;
			height: 12px;
		}
		.article-image {
			height: 200px;
			border-radius: 0;
			img {
				width: 100%;
				height: 100%;
				object-fit: cover;
			}
		}
	}
</style>