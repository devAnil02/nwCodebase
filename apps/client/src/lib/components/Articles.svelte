<!-- <script>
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
				'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
		},
		{
			id: 2,
			title: 'The role of regulation in forex trading: what to look for',
			author: 'JOHN DOE',
			date: '19 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
		},
		{
			id: 3,
			title: 'The role of regulation in forex trading: what to look for',
			author: 'JOHN DOE',
			date: '19 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
		},
		{
			id: 4,
			title: 'Market analysis techniques for beginners',
			author: 'JANE SMITH',
			date: '22 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
		},
		{
			id: 5,
			title: 'Understanding currency pairs and their volatility',
			author: 'MARK JOHNSON',
			date: '25 OCT 2022',
			excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
			image:
				'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
		}
	];

	let currentIndex = 0;
	let slidesPerView = 3;
	let sliderContainer;
	let isDragging = false;
	let startPos = 0;
	let currentTranslate = 0;
	let prevTranslate = 0;
	let sliderWidth = 0;
	let mobileView = false;

	// Calculate the transform value based on current index and slides per view
	$: transformValue = mobileView
		? `translateX(calc(-${currentIndex * 100}vw - ${currentIndex * 16}px))` /* approximate 1rem in vw */
		: `translateX(-${currentIndex * (100 / slidesPerView)}%)`;

	// Update responsive values
	const updateSlidesPerView = () => {
		if (window.innerWidth < 768) {
			slidesPerView = 1;
			mobileView = true;
		} else if (window.innerWidth < 1024) {
			slidesPerView = 2;
			mobileView = false;
		} else {
			slidesPerView = 3;
			mobileView = false;
		}

		// Reset currentIndex if it's out of bounds after resize
		const maxIndex = Math.max(0, articles.length - slidesPerView);
		if (currentIndex > maxIndex) {
			currentIndex = maxIndex;
		}
	};

	onMount(() => {
		updateSlidesPerView();
		window.addEventListener('resize', updateSlidesPerView);

		// Calculate slider width
		if (sliderContainer) {
			sliderWidth = sliderContainer.offsetWidth;
		}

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

	// const goToSlide = (index) => {
	// 	const maxIndex = articles.length - slidesPerView;
	// 	if (index >= 0 && index <= maxIndex) {
	// 		currentIndex = index;
	// 	} else if (index > maxIndex) {
	// 		currentIndex = maxIndex;
	// 	}
	// };

	// Touch/mouse events for dragging
	const touchStart = (event) => {
		isDragging = true;
		startPos = getPositionX(event);
		prevTranslate = currentIndex * (100 / slidesPerView);
		sliderContainer.style.cursor = 'grabbing';
		sliderContainer.style.transition = 'none';
	};

	const touchMove = (event) => {
		if (!isDragging) return;
		const currentPosition = getPositionX(event);
		const diff = currentPosition - startPos;
		currentTranslate = prevTranslate + (diff / sliderWidth) * 100;
		sliderContainer.style.transform = `translateX(-${currentTranslate}%)`;
	};

	const touchEnd = () => {
		if (!isDragging) return;
		isDragging = false;
		sliderContainer.style.cursor = 'grab';
		sliderContainer.style.transition = 'transform 0.5s ease-in-out';

		const movedBy = currentTranslate - prevTranslate;

		// Determine if the slide should change based on drag distance
		if (movedBy < -10 && currentIndex < articles.length - slidesPerView) {
			currentIndex++;
		} else if (movedBy > 10 && currentIndex > 0) {
			currentIndex--;
		} else {
			// Return to original position
			sliderContainer.style.transform = `translateX(-${currentIndex * (100 / slidesPerView)}%)`;
		}
	};

	const getPositionX = (event) => {
		return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
	};

	// Calculate total number of pages for pagination dots
	const goToSlide = (index) => {
		if (mobileView) {
			// In mobile view, we can go directly to any slide since we show one at a time
			if (index >= 0 && index < articles.length) {
				currentIndex = index;
			}
		} else {
			// In desktop/tablet view, respect slidesPerView
			const maxIndex = articles.length - slidesPerView;
			if (index >= 0 && index <= maxIndex) {
				currentIndex = index;
			} else if (index > maxIndex) {
				currentIndex = maxIndex;
			}
		}
	};

	// Calculate total number of pages for pagination dots
	$: totalPages = mobileView ? articles.length : Math.max(1, articles.length - slidesPerView + 1);
</script>

<section class="article-section">
	<Wrapper class="wrapper">
		<div class="articles-header">
			<h2>Our Articles</h2>
			<p>Latest News</p>
		</div>

		<div class="slider-container">
			<button
				aria-label="Previous article"
				class="nav-button prev"
				on:click={prevSlide}
				disabled={currentIndex === 0}
			>
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
					<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
				</svg>
			</button>

			<div class="slider-viewport" style="overflow: hidden;">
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
					style="transform: {transformValue}; width: {mobileView
						? `${articles.length * 100}%`
						: '100%'}"
					role="row"
					aria-labelledby="Slider container"
					tabindex="0"
				>
					{#each articles as article, i}
						<div
							class="article-card"
							style="width: {mobileView ? `${100 / articles.length}%` : `${100 / slidesPerView}%`};"
						>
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
			</div>

			<button
				class="nav-button next"
				on:click={nextSlide}
				disabled={currentIndex >= articles.length - slidesPerView}
				aria-label="Next article"
			>
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
					<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
				</svg>
			</button>
		</div>

		<div class="pagination-dots">
			{#each Array(totalPages) as _, i}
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

	.slider-viewport {
		overflow: hidden;
		width: 100%;
	}

	.slider-container {
		position: relative;
		margin-bottom: 1.5rem;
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

	@media only screen and (max-width: 1023px) {
		.article-card {
			padding: 0 0.5rem;
		}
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
		.article-card {
			padding: 0;
			flex-shrink: 0;
			box-sizing: border-box;
			width: 100%; /* Let parent control exact width */
		}
		.article-content {
			padding: 0 0.5rem;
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
</style> -->


<script>
	import { onMount } from 'svelte';
	
	const articles = [
	  {
		id: 1,
		title: 'The role of regulation in forex trading: what to look for',
		author: 'JOHN DOE',
		date: '19 OCT 2022',
		excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
		image: 'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
	  },
	  {
		id: 2,
		title: 'The role of regulation in forex trading: what to look for',
		author: 'JOHN DOE',
		date: '19 OCT 2022',
		excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
		image: 'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
	  },
	  {
		id: 3,
		title: 'The role of regulation in forex trading: what to look for',
		author: 'JOHN DOE',
		date: '19 OCT 2022',
		excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
		image: 'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
	  },
	  {
		id: 4,
		title: 'Market analysis techniques for beginners',
		author: 'JANE SMITH',
		date: '22 OCT 2022',
		excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
		image: 'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
	  },
	  {
		id: 5,
		title: 'Understanding currency pairs and their volatility',
		author: 'MARK JOHNSON',
		date: '25 OCT 2022',
		excerpt: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor...',
		image: 'https://images.unsplash.com/photo-1746483965832-40cd64149b4f?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
	  }
	];
  
	let currentIndex = 0;
	let slidesPerView = 3;
	let mobileView = false;
	let sliderWidth = 0;
	let sliderContainer;
  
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
	//   }, 5000);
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
	  <h2>Our Articles</h2>
	  <p>Latest News</p>
	</div>
  
	<div class="slider-container" bind:this={sliderContainer}>
	  <button
		aria-label="Previous article"
		class="nav-button prev"
		on:click={prevSlide}
		disabled={currentIndex === 0}
	  >
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
		  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
		</svg>
	  </button>
  
	  <!-- svelte-ignore a11y_no_static_element_interactions -->
	  <div 
		class="slider-track"
		style={`transform: translateX(-${currentIndex * (100 / slidesPerView)}%)`}
		on:mouseenter={stopAutoPlay}
		aria-hidden="true"
	  >
		{#each articles as article}
		  <a 
	  				href={`/blogs/${article.slug}`}
			class="article-card"
			style="width: {mobileView ? '100%' : `${100 / slidesPerView}%`};"
		  >
			<div class="article-image">
			  <img
				src={article.image}
				alt="Article thumbnail"
			  />
			  <span class="article-tag">LATEST NEWS</span>
			</div>
			<div class="article-content">
			  <h3>{article.title}</h3>
			  <div class="article-meta">BY {article.author} | {article.date}</div>
			  <p>{article.excerpt}</p>
			</div>
		  </a>
		{/each}
	  </div>
  
	  <button
		class="nav-button next"
		on:click={nextSlide}
		disabled={currentIndex >= articles.length - slidesPerView}
		aria-label="Next article"
	  >
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
		  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
		</svg>
	  </button>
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
	.wrapper{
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
	}
  
	.article-content p {
	  font-size: 1rem;
	  color: #858585;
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
		p{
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
	  .nav-button {
		display: none;
	  }
	  .dot {
		width: 12px;
		height: 12px;
	  }
	  .article-image{
			height: 200px;
			border-radius: 0;
			img{
				width:100%;
				height:100%;
				object-fit: cover;
			}
		}
	}
  </style>
  