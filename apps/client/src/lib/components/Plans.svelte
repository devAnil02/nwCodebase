<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	import { modalStore } from '../../stores/storeModal';
	import '../styles/Plans.css';
	const { data } = $props();
	import { PUBLIC_PRODUCT_URL, PUBLIC_STRIPE_BASE_URL, PUBLIC_CHECKOUT_BASE_URL } from '$env/static/public';	

	let modalState;
	const unsubscribe = modalStore.subscribe((state) => {
		modalState = state;
	});

	let currentIndex = $state(1);
	let planBUuid = $state(null);
	let countryCode = 'US';

	// Pricing helpers (premium card)
	function parseNumber(value) {
		if (value === undefined || value === null) return 0;
		const n = Number(String(value).replace(/[^0-9.]+/g, ''));
		return isNaN(n) ? 0 : n;
	}

	// Calculate premium pricing - moved to $derived section below

	// state for View more.../less in premium and free cards
	let showMorePremium = $state(false);
	let showMoreFree = $state(false);

	function togglePremium() {
		showMorePremium = !showMorePremium;
	}

	function toggleFree() {
		showMoreFree = !showMoreFree;
	}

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
	/* ----------------- CHANGES END ----------------- */

	// Custom API function to fetch plans
	async function fetchPlansWithCountryCode(countryCode = 'US') {
		try {
			console.log('Calling API with country code:', countryCode);
			
			const query = `?country_code=${countryCode}`;
			const response = await fetch(`${PUBLIC_STRIPE_BASE_URL}/stripe/get-plans${query}`, {
				method: 'GET',
				headers: {
					'Content-Type': 'application/json',
					accept: 'application/json'
				}
			});

			if (!response.ok) {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(errorData.message || 'Something went wrong');
			}

			const json = await response.json();
			console.log('API Response:', json);
			
			// Extract plan with type "B"
			const planB = json.plans.find(plan => plan.plan_type === 'B');
			if (planB) {
				planBUuid = planB.plan_uuid;
				console.log('Plan B UUID:', planBUuid);
			} else {
				console.warn('No plan with type "B" found');
			}
			
			return json;
		} catch (error) {
			console.error('Error fetching plans:', error);
			throw error;
		}
	}

	// Function to handle premium button click
	function handlePremiumClick() {
		if (planBUuid) {
			const checkoutUrl = `${PUBLIC_CHECKOUT_BASE_URL}/subscription?plan=${planBUuid}&country_code=${countryCode}&origin=home`;
			console.log('Redirecting to checkout:', checkoutUrl);
			window.location.href = checkoutUrl;
		} else {
			console.error('Plan B UUID not available');
		}
	}

	// Call API on mount
	onMount(async () => {
		try {
			await fetchPlansWithCountryCode('US');
		} catch (error) {
			console.error('Failed to fetch plans:', error);
		}
	});

	const premiumStrike = $derived(parseNumber(data?.cards?.[0]?.strike_price));
	const premiumAnnual = $derived(parseNumber(data?.cards?.[0]?.price));
	const premiumDiscount = $derived(Math.max(premiumStrike - premiumAnnual, 0));
	const premiumMonthly = $derived(premiumAnnual ? premiumAnnual / 12 : 0);
	const premiumMonthlyDisplay = $derived(premiumMonthly ? `$${premiumMonthly.toFixed(2)}` : '');
</script>

<section id="plans" class="plans-container">
	<img src="./leaves-bg.svg" alt="bg" class="leaves-bg" />
	<img src={data.showcase_image} class="plans-bg" alt="plans" />

	<!-- Desktop Layout -->
	<div class="desktop-layout">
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
						<div class="recommended-badge"><span>{data.cards?.[0]?.best_plan ? 'Recommended' : ''}</span></div>
						<div class="premium-plan-card">
							<div class="premium-price">
								<h3 class="premium-header center">{data?.cards?.[0]?.heading}</h3>
								<p class="premium-desc center">{data?.cards?.[0]?.description || ''}</p>
								{#if premiumDiscount > 0}
									<div class="discount-pill center">30% Off</div>
								{/if}
								<div class="price-display center">
									<span class="price-just">Just</span>
									<span class="price-main">{premiumMonthlyDisplay}</span>
									<span class="price-suffix">/month</span>
								</div>
								<div class="billing-note center">
									<span class="strike-small">{data?.cards?.[0]?.strike_price || ''}</span>
									&nbsp;{data?.cards?.[0]?.price || ''}{data?.cards?.[0]?.price_text || ''}
								</div>
							</div>

							<!-- ----------------- CHANGES START ----------------- -->
							<div class="features-list">
								{#each showMorePremium ? data.cards[0].features : data.cards[0].features.slice(0, 7) as feature}
									<div class="feature-item">
										<img src={feature.icon ? feature.icon : '/tickwhite.svg'} alt="tick" />
										<span class="feature-text">{feature.label}</span>
									</div>
								{/each}

								{#if data.cards[0].features.length > 6}
									<button class="show-more-btn" style="color: white;" onclick={togglePremium}>
										{showMorePremium ? 'View Less' : 'View More...'}
									</button>
								{/if}
							</div>

							<button
							onclick={handlePremiumClick}
								class="select-button premium-select-button"
								style="margin-top: 2.5rem; margin-bottom: 0.5rem;"
							>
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
					</div>

					<!-- Free Plan Card -->
					<div class="free-plan-card">
						<h2 class="free-plan-title">{data.cards[1].heading}</h2>
						<span class="free-plan-desc">{data.cards[1].description}</span>

						<!-- ----------------- CHANGES START ----------------- -->
						<div class="features-list">
							{#each showMoreFree ? data.cards[1].features : data.cards[1].features.slice(0, 7) as feature}
								<div class="feature-item">
									<img
										src={feature.icon
											? feature.icon
											: feature.included
												? '/bluetick.svg'
												: '/cross.svg'}
										alt="tick"
									/>
									<span class="feature-text" class:strikethrough={!feature.included}
										>{feature.label}</span
									>
								</div>
							{/each}

							{#if data.cards[1].features.length > 6}
								<button class="show-more-btn" onclick={toggleFree}>
									{showMoreFree ? 'View Less' : 'View More...'}
								</button>
							{/if}
						</div>

						<button
									onclick={() => window.open(PUBLIC_PRODUCT_URL, '_blank')}
									class="select-button free-select-button"
							style="margin-top: 2.5rem; margin-bottom: 0.5rem;"
						>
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
	</div>

	<!-- Mobile Carousel Layout -->
	<div class="mobile-layout">
		<div>
			<h1 class="plan-title center">{data.heading}</h1>
			<h4 class="plan-para center font-weight-normal">{data.sub_heading}</h4>

			<div class="plans">
				<div class="mobile-slider-wrapper">
					<div
						class="pricing-slider"
						ontouchstart={handleTouchStart}
						ontouchend={handleTouchEnd}
						style={`transform: translateX(-${currentIndex * 33.333}%);`}
					>
						{#each slides as slide, index}
							{#if slide.type === 'image'}
								<div class="image_slide" class:visible={currentIndex === 0}>
									<img src={slide.content} alt="our plans" class="men" />
								</div>
							{:else if slide.type === 'premium'}
								<div class="premium-container" class:visible={currentIndex === 1}>
										<div class="recommended-badge"><span>{slide.content.best_plan ? 'Recommended' : ''}</span></div>
									<div class="premium-plan-card">
										<div class="premium-price">
											<h3 class="premium-header center">{data?.cards?.[0]?.heading || ''}</h3>
											<p class="premium-desc center">{data?.cards?.[0]?.description || ''}</p>
											{#if premiumDiscount > 0}
												<div class="discount-pill center">${premiumDiscount} Off</div>
											{/if}
											<div class="price-display center">
												<span class="price-just">Just</span>
												<span class="price-main">{premiumMonthlyDisplay}</span>
												<span class="price-suffix">/month</span>
											</div>
											<div class="billing-note center">
												<span class="strike-small">{data?.cards?.[0]?.strike_price || ''}</span>
												&nbsp;{data?.cards?.[0]?.price || ''}{data?.cards?.[0]?.price_text || ''}
											</div>
										</div>
										<div class="features-list">
											{#each showMorePremium ? slide.content.features : slide.content.features.slice(0, 7) as feature}
												<div class="feature-item">
													<img src={feature.icon || '/tickwhite.svg'} alt="tick" />
													<span class="feature-text">{feature.label}</span>
												</div>
											{/each}

											{#if slide.content.features.length > 7}
												<button class="show-more-btn" style="color: white;" onclick={togglePremium}>
													{showMorePremium ? 'View Less' : 'View More...'}
												</button>
											{/if}
										</div>
										<button
										onclick={handlePremiumClick}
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
								</div>
							{:else if slide.type === 'free'}
								<div class="free-plan-card" class:visible={currentIndex === 2}>
									<h2 class="free-plan-title">{data.cards[1].heading}</h2>
									<span class="free-plan-desc">{data.cards[1].description}</span>

									<div class="features-list">
										{#each showMoreFree ? slide.content.features : slide.content.features.slice(0, 7) as feature}
											<div class="feature-item">
												<img
													src={feature.icon || feature.included ? '/bluetick.svg' : '/cross.svg'}
													alt="tick"
												/>
												<span class="feature-text" class:strikethrough={!feature.included}
													>{feature.label}</span
												>
											</div>
										{/each}

										{#if slide.content.features.length > 7}
											<button class="show-more-btn" onclick={toggleFree}>
												{showMoreFree ? 'View Less' : 'View More...'}
											</button>
										{/if}
									</div>

									<button
									onclick={() => window.open(PUBLIC_PRODUCT_URL, '_blank')}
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
								onclick={() => goToSlide(index)}
								aria-label={`Go to slide ${index + 1}`}
							></button>
						{/each}
					</div>

					<!-- Navigation Arrows (Optional) -->
					<div class="slider-nav">
						<button
							class="nav-arrow nav-prev {currentIndex === 0 ? 'disabled' : ''}"
							onclick={prevSlide}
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
							onclick={nextSlide}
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
	</div>
</section>
