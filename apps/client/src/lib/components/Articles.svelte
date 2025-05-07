<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';

	// Sample article data
	const articles = [
		{
			id: 1,
			title: 'The role of regulation in forex trading: what to look for',
			author: 'JOHN DOE',
			date: '19 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-03-11%20at%2012.50.25%20PM-BO7zNgiiRB1OIQfh5CGavyuur7bkEu.png'
		},
		{
			id: 2,
			title: 'The role of regulation in forex trading: what to look for',
			author: 'JOHN DOE',
			date: '19 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-03-11%20at%2012.50.25%20PM-BO7zNgiiRB1OIQfh5CGavyuur7bkEu.png'
		},
		{
			id: 3,
			title: 'The role of regulation in forex trading: what to look for',
			author: 'JOHN DOE',
			date: '19 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-03-11%20at%2012.50.25%20PM-BO7zNgiiRB1OIQfh5CGavyuur7bkEu.png'
		},
		{
			id: 4,
			title: 'Market analysis techniques for beginners',
			author: 'JANE SMITH',
			date: '22 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-03-11%20at%2012.50.25%20PM-BO7zNgiiRB1OIQfh5CGavyuur7bkEu.png'
		},
		{
			id: 5,
			title: 'Understanding currency pairs and their volatility',
			author: 'MARK JOHNSON',
			date: '25 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-03-11%20at%2012.50.25%20PM-BO7zNgiiRB1OIQfh5CGavyuur7bkEu.png'
		}
	];

	let currentIndex = 0;
	let slidesPerView = 3;
	let sliderContainer;
	let isDragging = false;
	let startPos = 0;
	let currentTranslate = 0;
	let prevTranslate = 0;

	// Responsive handling
	const updateSlidesPerView = () => {
		if (window.innerWidth < 768) {
			slidesPerView = 1;
		} else if (window.innerWidth < 1024) {
			slidesPerView = 2;
		} else {
			slidesPerView = 3;
		}
	};

	onMount(() => {
		updateSlidesPerView();
		window.addEventListener('resize', updateSlidesPerView);

		return () => {
			window.removeEventListener('resize', updateSlidesPerView);
		};
	});

	// Navigation functions
	const nextSlide = () => {
		if (currentIndex < articles.length - slidesPerView) {
			currentIndex++;
		}
	};

	const prevSlide = () => {
		if (currentIndex > 0) {
			currentIndex--;
		}
	};

	const goToSlide = (index) => {
		if (index >= 0 && index <= articles.length - slidesPerView) {
			currentIndex = index;
		}
	};

	// Touch/mouse events for dragging
	const touchStart = (event) => {
		isDragging = true;
		startPos = getPositionX(event);
		sliderContainer.style.cursor = 'grabbing';
	};

	const touchMove = (event) => {
		if (isDragging) {
			const currentPosition = getPositionX(event);
			currentTranslate = prevTranslate + currentPosition - startPos;
		}
	};

	const touchEnd = () => {
		isDragging = false;
		const movedBy = currentTranslate - prevTranslate;

		// Determine if the slide should change based on drag distance
		if (movedBy < -100 && currentIndex < articles.length - slidesPerView) {
			currentIndex++;
		} else if (movedBy > 100 && currentIndex > 0) {
			currentIndex--;
		}

		prevTranslate = currentTranslate;
		sliderContainer.style.cursor = 'grab';
	};

	const getPositionX = (event) => {
		return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
	};

	// Calculate visible articles based on current index and slides per view
	$: visibleArticles = articles.slice(currentIndex, currentIndex + slidesPerView);

	// Calculate total number of pages for pagination dots
	$: totalPages = Math.ceil(articles.length / slidesPerView);
	$: currentPage = Math.floor(currentIndex / slidesPerView);
</script>

<section class="article-section">
	<Wrapper class="wrapper">
		<div class="articles-header">
			<h2>Our Articles</h2>
			<p>Latest News</p>
		</div>

		<div class="slider-container">
			<button
				aria-label="Article Button"
				aria-labelledby="Button"
				class="nav-button prev"
				on:click={prevSlide}
				disabled={currentIndex === 0}
			>
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
					<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
				</svg>
			</button>

			<div
				class="slider-track"
				bind:this={sliderContainer}
				on:mousedown={touchStart}
				on:mousemove={touchMove}
				on:mouseup={touchEnd}
				on:mouseleave={touchEnd}
				on:touchstart={touchStart}
				on:touchmove={touchMove}
				on:touchend={touchEnd}
				style="transform: translateX(-{(currentIndex * 100) / slidesPerView}%)"
				role="row"
				aria-labelledby="Slider container"
				tabindex="0"
			>
				{#each articles as article, i}
					<div class="article-card">
						<div class="article-image">
							<img
								src={article.image.replace(
									/\/[^/]+\.png$/,
									'/placeholder.svg?height=200&width=400'
								) || '/placeholder.svg'}
								alt="Article thumbnail"
							/>
							<span class="article-tag">LATEST NEWS</span>
						</div>
						<div class="article-content">
							<h3>{article.title}</h3>
							<div class="article-meta">BY {article.author} | {article.date}</div>
							<p>{article.excerpt}</p>
						</div>
					</div>
				{/each}
			</div>

			<button
				class="nav-button next"
				on:click={nextSlide}
				disabled={currentIndex >= articles.length - slidesPerView}
				aria-label="Article arrow"
				aria-labelledby="Button"
			>
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
					<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
				</svg>
			</button>
		</div>

		<div class="pagination-dots">
			{#each Array(Math.ceil((articles.length - slidesPerView + 1) / 1)) as _, i}
				<button
					class="dot {currentIndex === i ? 'active' : ''}"
					on:click={() => goToSlide(i)}
					aria-label="Go to slide {i + 1}"
				></button>
			{/each}
		</div>
	</Wrapper>
</section>

<style>
	.article-section {
		padding: 3.75rem 0;
	}
	.articles-header {
		text-align: center;
		margin-bottom: 2rem;
	}

	.articles-header h2 {
		color: #1a73e8;
		font-size: 2.5rem;
		margin: 0;
		font-weight: 600;
		font-size: clamp(28px, 3.5vw, 36px);
		font-weight: normal;
	}

	.articles-header p {
		color: #333;
		font-size: 1.2rem;
	}

	.slider-container {
		position: relative;
		overflow: hidden;
		margin-bottom: 1.5rem;
	}

	.slider-track {
		display: flex;
		transition: transform 0.5s ease-in-out;
		width: calc(100% * (5 / 3)); /* Adjust based on total articles / slidesPerView */
		cursor: grab;
	}

	.article-image {
		position: relative;
		overflow: hidden;
		border-radius: 8px;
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
		padding: 0.5rem 1rem;
		font-size: 0.75rem;
		font-weight: bold;
	}

	.article-content h3 {
		font-size: 1.25rem;
		margin: 0 0 0.5rem;
		color: #333;
		line-height: 1.4;
	}

	.article-meta {
		font-size: 0.8rem;
		color: #666;
		margin-bottom: 0.75rem;
	}

	.article-content p {
		font-size: 0.9rem;
		color: #666;
		line-height: 1.6;
		margin: 0;
	}

	.nav-button {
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
	}

	.nav-button:hover {
		background-color: #f5f5f5;
	}

	.nav-button:disabled {
		opacity: 0.5;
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
	}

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
	@media only screen and (max-width: 767px) {
		.article-section {
			padding: 0.75rem 1rem;
		}
		h2 {
			font-size: var(--font-size-26) !important;
			font-weight: 600 !important;
		}
		p {
			font-size: var(--font-size-14) !important;
			font-weight: 500;
			color: #111111 !important;
		}
		.slider-track {
			width: calc(100% * (5 / 2));
		}
		.article-tag {
			padding: 0.2rem 0.5rem;
			font-size: 0.55rem;
		}
		.article-content h3 {
			font-size: 1rem;
		}
		.article-image img {
			height: 120px;
		}
		.article-meta {
			font-size: 0.5rem;
		}
		.nav-button {
			display: none;
		}
		.dot {
			width: 12px;
			height: 12px;
		}
	}
</style>
