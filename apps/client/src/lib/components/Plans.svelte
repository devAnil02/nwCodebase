<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	import { modalStore } from '../../stores/storeModal';
	export let data;

	let modalState;
	const unsubscribe = modalStore.subscribe((state) => {
		modalState = state;
	});

	let currentIndex = 1;
	let isMobile = false;

	let checkMobile = () => {
		isMobile = window.innerWidth < 767;
	};

	onMount(() => {
		checkMobile();
		window.addEventListener('resize', checkMobile);
		return () => window.removeEventListener('resize', checkMobile);
	});

	// Enhanced touch handler for mobile swipe
	let startX = 0;
	let startY = 0;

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
			if (diffX > 0 && currentIndex < slides.length - 1) {
				currentIndex++;
			} else if (diffX < 0 && currentIndex > 0) {
				currentIndex--;
			}
		}
	}

	const slides = [
		{
			type: 'image',
			content: data.showcase_image
		},
		{
			type: 'premium',
			content: data.cards[0]
		},
		{
			type: 'free',
			content: data.cards[1]
		}
	];

	// Desktop nav
	function goToSlide(index) {
		currentIndex = index;
	}
	function nextSlide() {
		if (currentIndex < slides.length - 1) {
			currentIndex++;
		}
	}
	function prevSlide() {
		if (currentIndex > 0) {
			currentIndex--;
		}
	}

	/* ----------------- CHANGES START ----------------- */
	// state for View more.../less in premium and free cards
	let showMorePremium = false;
	let showMoreFree = false;

	function togglePremium() {
		showMorePremium = !showMorePremium;
	}

	function toggleFree() {
		showMoreFree = !showMoreFree;
	}
	/* ----------------- CHANGES END ----------------- */
</script>

<section id="plans" class="plans-container">
	<img src="./leaves-bg.svg" alt="bg" class="leaves-bg" />
	<img src={data.showcase_image} class="plans-bg" alt="plans" />

	{#if !isMobile}
		<!-- DESKTOP VERSION -->
		<Wrapper>
			<h1 class="plan-title center">{data.heading}</h1>
			<h4 class="plan-para center font-weight-normal">{data.sub_heading}</h4>

			<div class="plans">
				<div class="images-illustration">
					<img src={data.showcase_image} alt="our plans" class="men" />
				</div>
				<div class="pricing-container">
					<div class="image_slide">
						<img src={data.showcase_image} alt="our plans" class="men" />
					</div>

					<!-- Premium Plan Card -->
					<div class="premium-container">
						<div class="premium-plan-card">
							<div class="premium-price">
								<span class="per-month">{data.cards[0].heading}</span>
<span class="price-wrapper">
	<span class="strike">{data.cards[0].strike_price}</span>
{data.cards[0].price}
<span class="small">{data.cards[0].price_text}</span>
</span>
								
								<span class="per-month">{data.cards[0].description}</span>
							</div>

							<!-- ----------------- CHANGES START ----------------- -->
							<div class="features-list">
								{#each showMorePremium ? data.cards[0].features : data.cards[0].features.slice(0, 6) as feature}
									<div class="feature-item">
										<img src={feature.icon ? feature.icon : '/tickwhite.svg'} alt="tick" />
										<span class="feature-text">{feature.label}</span>
									</div>
								{/each}

								{#if data.cards[0].features.length > 7}
									<button class="show-more-btn" style="color: white;" on:click={togglePremium}>
										{showMorePremium ? 'View Less' : 'View More...'}
									</button>
								{/if}
							</div>

							<button on:click={modalStore.toggleModal} class="select-button premium-select-button" style="margin-top: 2.5rem; margin-bottom: 0.5rem;">
								{data.cards[0].cta}
								<svg
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
									class="arrow"
								>
									<path
										d="M4 12H20M20 12L14 6M20 12L14 18"
										stroke="white"
										stroke-width="3"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
								</svg>
							</button>
							<!-- ----------------- CHANGES END ----------------- -->
						</div>

						{#if data.cards[0].best_plan}
							<div class="best-plan-sidebar">
								<div class="best-plan-text">Best Value</div>
							</div>
						{/if}
					</div>

					<!-- Free Plan Card -->
					<div class="free-plan-card">
						<h2 class="free-plan-title">{data.cards[1].heading}</h2>
						<span class="free-plan-desc">{data.cards[1].description}</span>

						<!-- ----------------- CHANGES START ----------------- -->
						<div class="features-list">
							{#each showMoreFree ? data.cards[1].features : data.cards[1].features.slice(0, 6) as feature}
								<div class="feature-item">
									<img
										src={feature.icon
											? feature.icon
											: feature.included
												? '/bluetick.svg'
												: '/cross.svg'}
										alt="tick"
									/>
									<span class="feature-text" class:strikethrough={!feature.included}>{feature.label}</span>
								</div>
							{/each}

							{#if data.cards[1].features.length > 7}
								<button class="show-more-btn" on:click={toggleFree}>
									{showMoreFree ? 'View Less' : 'View More...'}
								</button>
							{/if}
						</div>

						<button on:click={modalStore.toggleModal} class="select-button free-select-button" style="margin-top: 2.5rem; margin-bottom: 0.5rem;">
							{data.cards[1].cta}
							<svg
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
								class="arrow"
							>
								<path
									d="M4 12H20M20 12L14 6M20 12L14 18"
									stroke="white"
									stroke-width="3"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</button>
						<!-- ----------------- CHANGES END ----------------- -->
					</div>
				</div>
			</div>
		</Wrapper>
	{:else}
		<div>
			<h1 class="plan-title center">{data.heading}</h1>
			<h4 class="plan-para center font-weight-normal">{data.sub_heading}</h4>

			<div class="plans">
				<div class="mobile-slider-wrapper">
					<div
						class="pricing-slider"
						on:touchstart={handleTouchStart}
						on:touchend={handleTouchEnd}
						style={`transform: translateX(-${currentIndex === 1 ? 33.33 : currentIndex * 32}%);`}
					>
						{#each slides as slide, index}
							{#if slide.type === 'image'}
								<div class="image_slide" class:visible={currentIndex === 0}>
									<img src={slide.content} alt="our plans" class="men" />
								</div>
							{:else if slide.type === 'premium'}
								<div class="premium-container">
									<div class="premium-plan-card">
										<div class="premium-price">
											<span class="per-month">{data.cards[0].heading}</span>
											<span class="strike">{data.cards[0].strike_price}</span>

											{data.cards[0].price}
											<span class="per-month">{data.cards[0].description}</span>
										</div>
										<div class="features-list">
											{#each showMorePremium ? slide.content.features : slide.content.features.slice(0, 6) as feature}
												<div class="feature-item">
													<img src={feature.icon || '/tickwhite.svg'} alt="tick" />
													<span class="feature-text">{feature.label}</span>
												</div>
											{/each}

											{#if slide.content.features.length > 5}
												<button
													class="show-more-btn"
													style="color: white;"
													on:click={togglePremium}
												>
													{showMorePremium ? 'View Less' : 'View More...'}
												</button>
											{/if}
										</div>
										<button
											on:click={modalStore.toggleModal}
											class="select-button premium-select-button"
											style="margin-top: 1.5rem; margin-bottom: 0.5rem;"
										>
											{data.cards[0].cta}
											<svg
												width="20"
												height="20"
												viewBox="0 0 24 24"
												fill="none"
												xmlns="http://www.w3.org/2000/svg"
												class="arrow"
											>
												<path
													d="M4 12H20M20 12L14 6M20 12L14 18"
													stroke="white"
													stroke-width="3"
													stroke-linecap="round"
													stroke-linejoin="round"
												/>
											</svg>
										</button>
									</div>
									{#if slide.content.best_plan}
										<div class="best-plan-sidebar">
											<div class="best-plan-text">Best Value</div>
										</div>
									{/if}
								</div>
							{:else if slide.type === 'free'}
								<div class="free-plan-card" class:visible={currentIndex === 2}>
									<h2 class="free-plan-title">{data.cards[1].heading}</h2>
									<span class="free-plan-desc">{data.cards[1].description}</span>

									<div class="features-list">
										{#each showMoreFree ? slide.content.features : slide.content.features.slice(0, 6) as feature}
											<div class="feature-item">
												<img
													src={feature.icon || feature.included ? '/bluetick.svg' : '/cross.svg'}
													alt="tick"
												/>
												<span class="feature-text" class:strikethrough={!feature.included}>{feature.label}</span>
											</div>
										{/each}

										{#if slide.content.features.length > 5}
											<button class="show-more-btn" on:click={toggleFree}>
												{showMoreFree ? 'View Less' : 'View More...'}
											</button>
										{/if}
									</div>

									<button
										on:click={modalStore.toggleModal}
										class="select-button free-select-button"
										style="margin-top: 1.5rem; margin-bottom: 0.5rem;"
									>
										{slide.content.cta}
										<svg
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
											class="arrow"
										>
											<path
												d="M4 12H20M20 12L14 6M20 12L14 18"
												stroke="currentColor"
												stroke-width="3"
												stroke-linecap="round"
												stroke-linejoin="round"
											/>
										</svg>
									</button>
								</div>
							{/if}
						{/each}
					</div>

					<!-- Add this new dots navigation -->
					<div class="slider-dots">
						{#each slides as _, index}
							<button
								class="dot {currentIndex === index ? 'active' : ''}"
								on:click={() => goToSlide(index)}
								aria-label={`Go to slide ${index + 1}`}
							></button>
						{/each}
					</div>

					<!-- Navigation Arrows (Optional) -->
					<div class="slider-nav">
						<button
							class="nav-arrow nav-prev {currentIndex === 0 ? 'disabled' : ''}"
							on:click={prevSlide}
							disabled={currentIndex === 0}
							aria-label="Previous slide"
						>
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
								<path
									d="M20 12H4M4 12L10 18M4 12L10 6"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</button>
						<button
							class="nav-arrow nav-next {currentIndex === slides.length - 1 ? 'disabled' : ''}"
							on:click={nextSlide}
							disabled={currentIndex === slides.length - 1}
							aria-label="Next slide"
						>
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
								<path
									d="M4 12H20M20 12L14 6M20 12L14 18"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>
	{/if}
</section>

<style>
	.show-more-btn {
		background: none;
		border: none;
		color: var(--blue-color);
		font-weight: 600;
		cursor: pointer;
		margin-top: 10px;
		align-self: flex-start;
	}
	.plan-title {
		color: var(--blue-color);
		font-weight: 500;
		font-size: clamp(28px, 3.5vw, 40px);
	}

	.image_slide {
		display: none;
	}

	.plan-para {
		color: black;
		font-size: 20px;
		font-weight: 500;
		margin-bottom: 2rem;
	}

	.plans-container {
		padding: 3em 0;
		padding-bottom: 0rem;
		background-color: #e8f1ff;
		position: relative;
	}

	.leaves-bg {
		position: absolute;
		bottom: 0;
		left: 4%;
		max-width: 800px;
		z-index: 1;
	}

	.plans-bg {
		position: absolute;
		display: none;
		z-index: -1;
	}

	.plans {
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		padding-bottom: 1.5rem;
		z-index: 2;
	}

	.images-illustration {
		position: relative;
		align-items: center;
	}

	.pricing-container {
		display: flex;
		justify-content: start;
		align-items: center;
		margin-right: auto;
	}
.price-wrapper{
	display: flex;
	align-items: center; 

	.small{
		font-size: 1.5rem;
		font-weight: 500;
	}
}
	/* Desktop Card Styles */
	.free-plan-card {
		background-color: white;
		border-radius: 1rem;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
		padding: 1.2rem 36px 1.5rem;
		width: 40%;
		display: flex;
		flex-direction: column;
	}

	.free-plan-title {
		font-weight: 600;
		margin-bottom: 1rem;
		margin-top: 1rem;
		line-height: 1;
		color: #0864e4;
	}
	.free-plan-desc {
		margin-bottom: 1.5rem;
		font-size: 20px;
		font-weight: normal;
	}

	.premium-container {
		display: flex;
		z-index: 100;
	}

	.premium-plan-card {
		max-width: 400px;
		min-width: 300px;
		background-color: var(--primary-color);
		color: white;
		border-top-left-radius: 1rem;
		border-bottom-left-radius: 1rem;
		padding: 70px 36px 58px;
		flex: 1;
	}

	.premium-price {
		font-size: 40px;
		font-weight: 700;
		margin-bottom: 2.5rem;
		line-height: 1;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}
	.strike {
		text-decoration: line-through;
		font-size: 1.5rem;
		color: var(--border-color);
		margin-right: .5rem;
	}

	.per-month {
		font-size: 20px;
		font-weight: normal;
	}

	.best-plan-sidebar {
		background-color: var(--blue-color);
		color: white;
		border-top-right-radius: 1rem;
		border-bottom-right-radius: 1rem;
		width: 64px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		padding: 25px 0;
	}

	.best-plan-text {
		transform: rotate(90deg);
		white-space: nowrap;
		font-size: 24px;
		font-weight: 400;
		letter-spacing: 0.05em;
	}

	/* Button Styles */
	.select-button {
		border: 2px solid;
		border-radius: 9999px;
		padding: 12px;
		font-size: 20px;
		font-weight: 600;
		margin-bottom: 35px;
		width: 100%;
		cursor: pointer;
		background: none;
		text-align: center;
		overflow: hidden;
		display: flex;
		justify-content: center;
		position: relative;
		transition: all 0.3s ease;
	}

	.select-button svg {
		margin-left: 8px;
		opacity: 0;
		position: absolute;
		right: -30px;
		transition: all 0.3s ease;
	}

	.select-button:hover {
		background-color: #0182fe;
		color: white;
		border-color: white;
	}

	.select-button:hover svg {
		opacity: 1;
		right: calc(25% - 30px);
		bottom: calc(100% - 35px);
	}

	.free-select-button {
		border-color: black;
		color: black;
	}

	.premium-select-button {
		border-color: white;
		color: white;
	}

	/* Features List */
	.features-list {
		display: flex;
		flex-direction: column;
		gap: 1.2rem;
		/* gap: 1.7rem; */
	}

	.feature-item {
		display: flex;
		align-items: center;
		/* align-items: baseline; */
	}

	.feature-text {
		margin-left: 12px;
		font-weight: 300;
		line-height: 1.4;
	}
	
	.feature-text.strikethrough {
		text-decoration: line-through;
		opacity: 0.6;
	}

	.men {
		object-fit: contain;
		max-height: 60vh;
		min-height: 500px;
		margin-top: 0;
		display: block;
		position: relative !important;
		bottom: 0 !important;
	}

	svg path {
		fill: transparent;
	}

	/* Mobile Slider Styles */
	.mobile-slider-wrapper {
		width: 100%;
		/* border: 1px solid black; */
		position: relative;
		overflow: hidden;
		/* padding-left: 1rem; */
	}

	.pricing-slider {
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.5s ease-in-out;
		width: 295%;
		/* width: fit-content; */
		/* 3 slides */
		height: auto;
		/* touch-action: pan-x; */
		-webkit-overflow-scrolling: touch;
	}

	/* .slide { */
	/* flex: 0 0 33.333%;
box-sizing: border-box;
padding: 0 10px;
border:1px solid black;
width: 100%;
box-sizing: border-box;*/
	/* } */

	/* Slide Indicators */
	/* .slider-indicators {
display: flex;
justify-content: center;
gap: 8px;
margin-top: 1.5rem;
padding: 0 1rem;
} */

	/* .slider-indicator {
width: 10px;
height: 12px;
border-radius: 80%;
background-color: #ccc;
border: none;
cursor: pointer;
transition: all 0.3s ease;
}

.slider-indicator.active {
background-color: var(--primary-color, #0864e4);
transform: scale(1.2);
}

.slider-indicator:hover {
background-color: #999;
} */

	/* Navigation Arrows */
	.slider-nav {
		display: flex;
		justify-content: space-between;
		position: absolute;
		top: 50%;
		left: 0;
		right: 0;
		transform: translateY(-50%);
		pointer-events: none;
		padding: 0 10px;
	}

	.nav-arrow {
		background: rgba(255, 255, 255, 0.9);
		border: 1px solid #ddd;
		border-radius: 50%;
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		pointer-events: auto;
		transition: all 0.3s ease;
		color: #333;
	}

	.nav-arrow:hover:not(.disabled) {
		background: white;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
		transform: scale(1.1);
	}

	.nav-arrow.disabled {
		opacity: 0.3;
		cursor: not-allowed;
	}
	.slider-dots {
		display: flex;
		justify-content: center;
		gap: 12px;
		margin-top: 10px;
		padding-bottom: 10px;
	}

	.dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background-color: #ccc;
		border: none;
		padding: 0;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.dot.active {
		background-color: var(--primary-color, #0864e4);
		transform: scale(1.2);
	}

	.dot:hover:not(.active) {
		background-color: #999;
	}

	/* Add mobile-specific styles for View more... button */
	@media only screen and (max-width: 767px) {
		.pricing-slider .show-more-btn {
			margin-top: 8px;
			font-size: 14px;
			align-self: flex-start;
		}

		.pricing-slider .premium-plan-card .show-more-btn {
			color: white !important;
		}
	}

	/* Mobile Responsive Styles */
	@media only screen and (max-width: 767px) {
		.plan-title {
			font-size: clamp(24px, 6vw, 32px);
		}

		.plan-para {
			font-size: 16px;
			margin-bottom: 1.5rem;
		}

		.images-illustration {
			display: none;
		}

		.plans {
			flex-wrap: wrap;
			padding: 0 !important;
			overflow: hidden;
			margin-bottom: 2rem;
		}

		.plans-container {
			margin-bottom: 6rem;
			padding: 1em 0;
			overflow-x: hidden;
		}

		.leaves-bg {
			display: none;
		}

		/* Mobile Slider Adjustments */
		/* .slide { */
		/* flex: 0 0 28.333%; */
		/* flex: 0 0 100%; */
		/* width: 33.333%; */
		/* min-width: 0; */
		/* margin-right:1rem; */
		/* padding: 0 0px 0px 16px; */
		/* flex: 0 0 33.33%;
width: 33.33%;
box-sizing: border-box;
} */

		/* Mobile Image Slide */
		.pricing-slider .image_slide {
			display: flex;
			justify-content: end;
			text-align: end;
			width: 100%;
			padding: 0;
			border: none;
		}

		.pricing-slider .image_slide:is(.visible) {
			justify-content: center;

			.men {
				margin-left: -40px;
			}
		}

		.pricing-slider .image_slide .men {
			width: 90%;
			margin-right: -10px;
		}

		/* Mobile Premium Card */
		.pricing-slider .premium-container {
			width: 70%;
			max-width: none;
			border: none;
			z-index: 500 !important;
		}

		.pricing-slider .premium-plan-card {
			width: 100% !important;
			min-width: 0 !important;
			max-width: none !important;
			padding: 1.5rem 1rem !important;
			border-radius: 1rem 0rem 0rem 1rem !important;
			box-sizing: border-box;
		}

		.pricing-slider .best-plan-sidebar {
			/* display: none; */
			width: 42px;
			min-height: 414px;
			.best-plan-text {
				font-size: var(--font-size-30) !important;
				font-weight: 400;
			}
		}

		/* Mobile Free Card */
		.pricing-slider .free-plan-card {
			width: 100% !important;
			padding: 1.5rem 1rem 1.5rem 1rem !important;
			/* margin-right: 4rem; */
			box-sizing: border-box;
			border: 1px solid #ddd;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
			z-index: 100;
			.features-list {
				padding-right: 3rem;
			}
		}

		.pricing-slider .free-plan-card.visible {
			margin-left: 100px;
		}

		/* Mobile Text Sizing */
		.pricing-slider .premium-price,
		.pricing-slider .free-plan-title {
			font-size: 2.25rem !important;
			font-weight: 500;
			line-height: 1.125;
			margin-bottom: 1rem;
		}

		.pricing-slider .select-button {
			min-width: 12.5rem;
			max-width: 13.5rem;
			padding: 0.75rem 1rem !important;
			font-size: 1.25rem !important;
			margin-bottom: 1rem !important;
			font-weight: 600;
		}

		.pricing-slider .feature-text {
			font-size: 0.85rem !important;
			line-height: 1.5;
		}

		.pricing-slider .features-list {
			gap: 0.75rem !important;
		}
		.free-plan-card .features-list {
			padding-right: rem;
			/* border: 1px solid black; */
		}

		.pricing-slider .feature-item img {
			width: 12px;
			height: 12px;
			flex-shrink: 0;
		}

		.pricing-slider .per-month {
			font-size: 1.25rem !important;
			font-weight: 500;
			line-height: 1.125;
		}

		/* Mobile Navigation */
		.slider-nav {
			display: none;
			/* Hide arrows on very small screens */
		}

		/* .slider-indicators {
margin-top: 1rem;
margin-bottom: 1.5rem;
} */
	}

	/* Tablet Responsive Styles */
	@media only screen and (min-width: 768px) and (max-width: 1180px) {
		.plans {
			flex-wrap: wrap;
			padding: 0 !important;
		}

		.image_slide {
			display: block;
			width: 33%;
			position: relative;
			height: 100%;
		}

		.image_slide .men {
			object-fit: cover;
			max-height: 100vh !important;
			min-height: 350px;
			width: 100% !important;
			margin-left: 0%;
			margin-top: 0;
			display: block;
			position: relative !important;
			bottom: 0 !important;
		}

		.images-illustration {
			display: none;
		}

		.pricing-container {
			margin-block: 36px;
			display: flex;
			justify-content: space-between;
		}

		.free-plan-card {
			padding: 36px 20px 47px;
		}

		.premium-plan-card {
			max-width: 300px;
			min-width: 200px;
			padding: 36px 20px 47px;
			width: fit-content !important;
		}

		.premium-price,
		.free-plan-title {
			font-size: 30px;
		}

		.select-button {
			padding: 0.5rem 0;
			font-size: 1rem;
		}

		.feature-text {
			font-size: 0.9rem;
		}
	}

	@media only screen and (min-width: 1180px) and (max-width: 1500px) {
		.premium-plan-card {
			padding: 45px 20px 47px !important;
		}

		.free-plan-card {
			padding: 24px 20px 40px !important;
		}
	}
</style>
