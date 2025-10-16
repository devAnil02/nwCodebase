<script>
	import '$lib/styles/home.css';
	import Card from './+card.svelte';
	import PriceCard from './+price-card.svelte';
	import FeatureCard from './+feature-card.svelte';
	import PriceCard_2 from './+price-card-2.svelte';
	import PriceCard_mob from './price-card-mob.svelte';
	import PriceCard_2_mob from './price-card-2-mob.svelte';

	import FeedbackCard from './+feedbackCard.svelte';
	import ProtectionCard from '../ProtectionCard.svelte';
	import { onMount, onDestroy } from 'svelte';
	import { initTimelineSteps } from './main.js';
	import { getPlans } from './subsciptionAPIs';
	import { getCountryFromIP } from './ipService.js';
	import CaraouselSection from './caraouselSection.svelte';
	import ProtectionCarousel from './ProtectionCarousel.svelte';
	import ProtectionCardsCarousel from './ProtectionCardsCarousel.svelte';
	import AlertCarousel from './AlertCarousel.svelte';
	import DataRemovelCarousel from './DataRemovelCarousel.svelte';

	let openIndex = 0; // Changed from 0 to -1 so no accordion is open by default

	function toggleAccordion(i) {
		openIndex = openIndex === i ? -1 : i; // toggle open/close
	}
	// Timer variables
	let timeLeft = 360; // 6 minutes in seconds
	let timerDisplay = '06:00';
	let timerInterval;

	//get plans data
	let plans = [];
	let plans_error = null;
	let loading = true;

	//GET COUNTRY CODE

	// Allowed countries
	const ALLOWED_COUNTRIES = {
		US: 'United States',
		IN: 'India',
		GB: 'UK',
		AU: 'Australia',
		NZ: 'New Zealand'
	};

	let countryCode = 'US'; // default
	let countryName = 'United States'; // default

	// Timer functions
	function updateTimer() {
		const minutes = Math.floor(timeLeft / 60);
		const seconds = timeLeft % 60;
		timerDisplay = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

		if (timeLeft > 0) {
			timeLeft--;
		} else {
			// Reset to 6 minutes when timer reaches 00:00
			timeLeft = 360;
		}
	}

	function startTimer() {
		timerInterval = setInterval(updateTimer, 1000);
	}

	function stopTimer() {
		if (timerInterval) {
			clearInterval(timerInterval);
		}
	}

	onMount(async () => {
		try {
			const country = await getCountryFromIP();
			if (country && ALLOWED_COUNTRIES[country.code]) {
				countryCode = country.code;
				countryName = ALLOWED_COUNTRIES[country.code];
			}

			plans = await getPlans({ data: countryCode });
		} catch (err) {
			plans_error = err.message;
			console.error('Error fetching plans:', err);
		} finally {
			loading = false;
		}

		// Start the timer when component mounts
		startTimer();

		// Cleanup timer when component is destroyed
		return () => {
			stopTimer();
		};
	});

	export let data;
	const { testimonials } = data;

	// const triggerFunction = () => {
	// 	document.querySelectorAll('.accordion-header').forEach((header) => {
	// 		header.addEventListener('click', () => {
	// 			const item = header.parentElement;
	// 			const openItem = document.querySelector('.accordion-item.open');

	// 			if (openItem && openItem !== item) {
	// 				openItem.classList.remove('open');
	// 			}

	// 			item.classList.toggle('open');
	// 		});
	// 	});
	// };

	onMount(() => {
		const cleanup = initTimelineSteps();
		// If cleanup is returned, call it when component is destroyed
		return () => {
			if (cleanup) cleanup();
		};
	});

	let container;
	let cardWidth = 0;
	let activeIndex = 1;
	let leftClicked = false;
	let rightClicked = false;

	// Scroll to center the card at a given index
	let isScrollingManually = false;
	let scrollTimeout;

	function scrollToIndex(index) {
		const cards = container.querySelectorAll('.feedback-card');
		if (!cards.length) return;

		index = Math.max(0, Math.min(index, cards.length - 1));
		const containerCenter = container.offsetWidth / 2;
		const card = cards[index];
		if (!card) return;

		const cardCenter = card.offsetLeft + card.offsetWidth / 2;
		const targetScrollLeft = cardCenter - containerCenter;
		const maxScroll = container.scrollWidth - container.offsetWidth;
		const finalScroll = Math.max(0, Math.min(targetScrollLeft, maxScroll));

		// 🔑 mark as manual scroll
		isScrollingManually = true;
		clearTimeout(scrollTimeout);
		scrollTimeout = setTimeout(() => {
			isScrollingManually = false; // re-enable auto update after animation
		}, 300);

		container.scrollTo({ left: finalScroll, behavior: 'smooth' });
		activeIndex = index;
	}

	// Scroll to the next card
	const scrollNext = () => {
		rightClicked = true;
		leftClicked = false;
		scrollToIndex(activeIndex + 1);
	};

	// Scroll to the previous card
	const scrollPrev = () => {
		leftClicked = true;
		rightClicked = false;

		scrollToIndex(activeIndex - 1);
	};

	// Update active index based on scroll position
	function updateActiveIndex() {
		if (isScrollingManually) return; // ⬅️ skip during manual scroll

		const center = container.scrollLeft + container.offsetWidth / 2;
		const cards = container.querySelectorAll('.feedback-card');
		let closest = 0;
		let minDist = Infinity;

		cards.forEach((card, i) => {
			const c = card.offsetLeft + card.offsetWidth / 2;
			const d = Math.abs(center - c);
			if (d < minDist) {
				minDist = d;
				closest = i;
			}
		});

		activeIndex = closest;
	}

	// Setup on mount
	onMount(() => {
		if (!container) return;

		// Set initial card width
		const firstCard = container.querySelector('.feedback-card');
		if (firstCard) {
			const style = getComputedStyle(firstCard);
			cardWidth =
				firstCard.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
		}

		// Scroll listener to track active index
		// const handleScroll = () => {
		// 	window.requestAnimationFrame(updateActiveIndex);
		// };
		let scrollTimeout;

		// Scroll listener
		const handleScroll = () => {
			clearTimeout(scrollTimeout);
			scrollTimeout = setTimeout(() => {
				updateActiveIndex();
			}, 100);
		};
		container.addEventListener('scroll', handleScroll);

		// Resize listener
		const handleResize = () => {
			const card = container.querySelector('.feedback-card');
			if (card) {
				const style = getComputedStyle(card);
				cardWidth = card.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
			}
			updateActiveIndex(); // Optional: update on resize too
		};
		window.addEventListener('resize', handleResize);

		// ✅ Call this once after everything is ready
		updateActiveIndex();

		return () => {
			container.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleResize);
		};
	});

	let expanded = []; // same length as testimonials

	// Initialize expanded flags as false
	$: expanded = testimonials.map(() => false);

	const MAX_LENGTH = 130;

	function toggleExpand(index) {
		expanded[index] = !expanded[index];
	}

	function getStars(rating) {
		const fullStars = Math.floor(rating);
		const hasHalfStar = rating % 1 >= 0.5;
		const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

		return [
			...Array(fullStars).fill('full'),
			...(hasHalfStar ? ['half'] : []),
			...Array(emptyStars).fill('empty')
		];
	}

	let images = ['/scam-sensei/laptop.svg', '/images/mobile.png'];

	let currentIndex = 0;
	let startX = 0;
	let startY = 0;
	let isDragging = false;

	const goToSlide = (index) => {
		currentIndex = Math.max(0, Math.min(index, images.length - 1));
	};

	const handleTouchStart = (e) => {
		startX = e.touches[0].clientX;
		startY = e.touches[0].clientY;
		isDragging = true;
	};

	const handleTouchEnd = (e) => {
		if (!isDragging) return;

		const endX = e.changedTouches[0].clientX;
		const endY = e.changedTouches[0].clientY;
		const deltaX = startX - endX;
		const deltaY = startY - endY;

		// Only handle horizontal swipes (ignore vertical scrolling)
		if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
			if (deltaX > 0 && currentIndex < images.length - 1) {
				// Swipe left - next slide
				goToSlide(currentIndex + 1);
			} else if (deltaX < 0 && currentIndex > 0) {
				// Swipe right - previous slide
				goToSlide(currentIndex - 1);
			}
		}

		isDragging = false;
	};

	let features = [
		'Multi-Channel Scam Simulations (Email, SMS & Phone Calls)',
		'Real-life Training Scenarios (Powered by Generative AI)',
		'Teaches Habitual Scam Identification (Learn to spot red flags)',
		'Scam Progress Dashboard (with monthly reports)',
		'Automatically scrub your exposed private data (Every 90 days)',
		'Unscammy Live Scam Companion (with Listen Mode)',
		'Latest Scam Trends & Safety Tips'
	];

	// ✅ PriceCard carousel logic
	let priceCarousel;
	let priceCurrentIndex = 1; // Start with second card (PriceCard_2_mob)
	let isDraggingPrice = false;
	let startXPrice = 0;

	function goToPriceSlide(index) {
		if (!priceCarousel) return;
		const slides = priceCarousel.querySelectorAll('.carousel-slide');
		const total = slides.length;
		priceCurrentIndex = Math.max(0, Math.min(index, total - 1));
		priceCarousel.querySelector('.carousel-track').style.transform =
			`translateX(-${priceCurrentIndex * 100}%)`;
	}

	// Swipe support
	onMount(() => {
		if (!priceCarousel) return;

		const track = priceCarousel.querySelector('.carousel-track');

		// Initialize carousel position to show second card first
		setTimeout(() => {
			goToPriceSlide(1);
		}, 100);

		track.addEventListener('touchstart', (e) => {
			startXPrice = e.touches[0].clientX;
			isDraggingPrice = true;
		});

		track.addEventListener('touchend', (e) => {
			if (!isDraggingPrice) return;
			const endX = e.changedTouches[0].clientX;
			const deltaX = startXPrice - endX;

			if (Math.abs(deltaX) > 50) {
				if (deltaX > 0 && priceCurrentIndex < 1) {
					goToPriceSlide(priceCurrentIndex + 1);
				} else if (deltaX < 0 && priceCurrentIndex > 0) {
					goToPriceSlide(priceCurrentIndex - 1);
				}
			}

			isDraggingPrice = false;
		});
	});

	let protectionCarousel;
	let protectionCurrentIndex = 0;
	let startXProtection = 0;
	let isDraggingProtection = false;

	let dataRemovalCarousel;
	let dataRemovalCurrentIndex = 0;
	let startYDataRemoval = 0;
	let isDraggingDataRemoval = false;

	let scamScenariosCarousel;
	let scamScenariosCurrentIndex = 0;
	let startXScamScenarios = 0;
	let isDraggingScamScenarios = false;

	let alertCarousel;
	let alertCurrentIndex = 0;
	let startYAlert = 0;
	let isDraggingAlert = false;

	function goToProtectionSlide(index) {
		if (!protectionCarousel) return;
		const track = protectionCarousel.querySelector('.carousel-track-vertical');
		const groups = protectionCarousel.querySelectorAll('.carousel-group');

		protectionCurrentIndex = Math.max(0, Math.min(index, groups.length - 1));

		if (window.innerWidth <= 475 && track) {
			// Calculate slide width based on the carousel container width
			const carouselWidth = protectionCarousel.offsetWidth;
			const slideWidth = carouselWidth; // Each slide takes full width of carousel container
			console.log('Carousel width:', carouselWidth, 'Index:', protectionCurrentIndex);
			track.style.transform = `translateX(-${protectionCurrentIndex * slideWidth}px)`;
		}
	}

	function goToDataRemovalSlide(index) {
		if (!dataRemovalCarousel) return;
		const track = dataRemovalCarousel.querySelector('.carousel-track-vertical');
		const groups = dataRemovalCarousel.querySelectorAll('.carousel-group');

		dataRemovalCurrentIndex = Math.max(0, Math.min(index, groups.length - 1));

		if (window.innerWidth <= 475 && track) {
			// Calculate slide width based on the carousel container width
			const carouselWidth = dataRemovalCarousel.offsetWidth;
			const slideWidth = carouselWidth; // Each slide takes full width of carousel container
			track.style.transform = `translateX(-${dataRemovalCurrentIndex * slideWidth}px)`;
		}
	}

	function goToScamScenariosSlide(index) {
		if (!scamScenariosCarousel) return;
		const track = scamScenariosCarousel.querySelector('.carousel-track-vertical');
		const groups = scamScenariosCarousel.querySelectorAll('.carousel-group');

		scamScenariosCurrentIndex = Math.max(0, Math.min(index, groups.length - 1));

		if (window.innerWidth <= 475 && track) {
			// Calculate slide width based on the carousel container width
			const carouselWidth = scamScenariosCarousel.offsetWidth;
			const slideWidth = carouselWidth; // Each slide takes full width of carousel container
			track.style.transform = `translateX(-${scamScenariosCurrentIndex * slideWidth}px)`;
		}
	}

	function goToAlertSlide(index) {
		if (!alertCarousel) return;
		const track = alertCarousel.querySelector('.carousel-track-vertical');
		const groups = alertCarousel.querySelectorAll('.carousel-group');

		alertCurrentIndex = Math.max(0, Math.min(index, groups.length - 1));

		if (window.innerWidth <= 475 && track) {
			// Calculate slide width based on the carousel container width
			const carouselWidth = alertCarousel.offsetWidth;
			const slideWidth = carouselWidth; // Each slide takes full width of carousel container
			track.style.transform = `translateX(-${alertCurrentIndex * slideWidth}px)`;
		}
	}

	onMount(() => {
		if (!protectionCarousel) return;
		const track = protectionCarousel.querySelector('.carousel-track-vertical');

		track.addEventListener('touchstart', (e) => {
			if (window.innerWidth > 475) return; // disable carousel on desktop
			startXProtection = e.touches[0].clientX;
			isDraggingProtection = true;
		});

		track.addEventListener('touchend', (e) => {
			if (!isDraggingProtection) return;
			const endX = e.changedTouches[0].clientX;
			const deltaX = startXProtection - endX;

			if (Math.abs(deltaX) > 40) {
				if (deltaX > 0) goToProtectionSlide(protectionCurrentIndex + 1);
				else goToProtectionSlide(protectionCurrentIndex - 1);
			}

			isDraggingProtection = false;
		});

		// Data removal carousel touch events
		if (!dataRemovalCarousel) return;
		const dataRemovalTrack = dataRemovalCarousel.querySelector('.carousel-track-vertical');

		dataRemovalTrack.addEventListener('touchstart', (e) => {
			if (window.innerWidth > 475) return; // disable carousel on desktop
			startYDataRemoval = e.touches[0].clientX; // Changed to clientX for horizontal
			isDraggingDataRemoval = true;
		});

		dataRemovalTrack.addEventListener('touchend', (e) => {
			if (!isDraggingDataRemoval) return;
			const endX = e.changedTouches[0].clientX; // Changed to clientX for horizontal
			const deltaX = startYDataRemoval - endX; // Changed to deltaX for horizontal

			if (Math.abs(deltaX) > 40) {
				if (deltaX > 0) goToDataRemovalSlide(dataRemovalCurrentIndex + 1);
				else goToDataRemovalSlide(dataRemovalCurrentIndex - 1);
			}

			isDraggingDataRemoval = false;
		});

		// Scam scenarios carousel touch events
		if (!scamScenariosCarousel) return;
		const scamScenariosTrack = scamScenariosCarousel.querySelector('.carousel-track-vertical');

		scamScenariosTrack.addEventListener('touchstart', (e) => {
			if (window.innerWidth > 475) return; // disable carousel on desktop
			startXScamScenarios = e.touches[0].clientX;
			isDraggingScamScenarios = true;
		});

		scamScenariosTrack.addEventListener('touchend', (e) => {
			if (!isDraggingScamScenarios) return;
			const endX = e.changedTouches[0].clientX;
			const deltaX = startXScamScenarios - endX;

			if (Math.abs(deltaX) > 40) {
				if (deltaX > 0) goToScamScenariosSlide(scamScenariosCurrentIndex + 1);
				else goToScamScenariosSlide(scamScenariosCurrentIndex - 1);
			}

			isDraggingScamScenarios = false;
		});

		// Alert carousel touch events
		if (!alertCarousel) return;
		const alertTrack = alertCarousel.querySelector('.carousel-track-vertical');

		alertTrack.addEventListener('touchstart', (e) => {
			if (window.innerWidth > 475) return; // disable carousel on desktop
			startYAlert = e.touches[0].clientX; // Changed to clientX for horizontal
			isDraggingAlert = true;
		});

		alertTrack.addEventListener('touchend', (e) => {
			if (!isDraggingAlert) return;
			const endX = e.changedTouches[0].clientX; // Changed to clientX for horizontal
			const deltaX = startYAlert - endX; // Changed to deltaX for horizontal

			if (Math.abs(deltaX) > 40) {
				if (deltaX > 0) goToAlertSlide(alertCurrentIndex + 1);
				else goToAlertSlide(alertCurrentIndex - 1);
			}

			isDraggingAlert = false;
		});
	});
</script>

<section class="main-section">
	<div class="main-content container">
		<div class="main-top">
			<div class="top-left">
				<button class="p-btn btn">The Problem</button>
				<h2 class="main-title">
					Scams Happens Every 6 Minutes in America
					<img src="/scam-sensei/america.svg" alt="" />
				</h2>
				<h4 class="main-sub">Traditional protection only saves you from old threats.</h4>
				<div class="Prob-p">
					<ul>
						<li class="Prob-li">
							Call filters only block known spam numbers, not new scammers using legitimate-looking
							lines
						</li>
						<li class="Prob-li">
							Site blockers flag threats after thousands are scammed, by the time it's listed, it's
							too late
						</li>
						<li class="Prob-li">
							Protection tools catch malware, not the psychological tactics that make people hand
							over money
						</li>
					</ul>

					<div class="border-gradient">
						<p>
							<span class="frustrating-truth">What's missing: </span> The ability to recognize a scam
							in the moment—before clicking, before transferring, before it's too late.
						</p>
					</div>
				</div>
			</div>

			<div class="top-right">
				<div class="glass-card">
					<p>Time until next scam victim</p>
					<h1>{timerDisplay}</h1>
					<!-- <div id='spinner'>
						<div class='bounce1'></div>
						<div class='bounce2'></div>
						<div class='bounce3'></div>
					</div> -->
				</div>
				<img src="/scam-sensei/blue-circle.svg" alt="circle-1" class="circle-1" />
				<img src="/scam-sensei/blue-circle.svg" alt="circle-2" class="circle-2" />
			</div>
		</div>
	</div>
</section>
<section class="alert-section">
	<div class="container alert-content">
		<div class="step-header">
			<h2>We Send You Practical Scam Trainings</h2>
			<p class="step-p">
				Stay ahead of scammers with training messages delivered straight to your email and messenger
				— teaching you how to spot and stop real threats in seconds.
			</p>
		</div>
		<!-- Desktop Alert Images -->
		<div class="desktop-alert-images alert-images">
			<img src="/scam-sensei/alert-1.svg" alt="alert-1" class="big-left" />
			<div class="right-stack">
				<img src="/images/alert-2.png" alt="alert-2" />
				<img src="/images/alert-3.png" alt="alert-3" />
			</div>
		</div>

		<!-- Mobile Alert Carousel -->
		<div class="mobile-alert-carousel">
			<div class="alert-carousel" bind:this={alertCarousel}>
				<div class="carousel-track-vertical">
					<!-- Slide 1: Alert-1 -->
					<div class="carousel-group">
						<div class="alert-slide">
							<img src="/scam-sensei/alert-1.svg" alt="alert-1" class="alert-image" />
						</div>
					</div>

					<!-- Slide 2: Right Stack (Alert-2 and Alert-3) -->
					<div class="carousel-group">
						<div class="alert-slide">
							<div class="right-stack-mobile">
								<img src="/images/alert-2.png" alt="alert-2" class="alert-image" />
								<img src="/images/alert-3.png" alt="alert-3" class="alert-image" />
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Dots for mobile -->
			<div class="carousel-dots-vertical">
				{#each [0, 1] as index}
					<button
						class="dot {alertCurrentIndex === index ? 'active' : ''}"
						onclick={() => goToAlertSlide(index)}
					></button>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="protection-section-2">
	<div class="container">
		<div class=" ">
			<div class="protection-content-1">
				<div class=" 	">
					<button class="p-btn btn">Family Guard</button>
					<h2>Protection Tailored for Every Family Member</h2>
				</div>
				<div class="p-button">
					<button
						onclick={() => {
							window.location.href = '#subscription';
						}}
						class="btn btn-lg btn-secondary main-btn"
					>
						<span> Protect Your Family</span>
					</button>
				</div>
			</div>
			<!-- Desktop Protection Cards -->
			<div class="protection-cards-grid desktop-protection-cards">
				<ProtectionCard
					title="For Worried Adult Children"
					quote="Give Your Parents a Shield Against Scammers
"
					benefits={[
						"Build your parents' confidence",
						'Track progress daily',
						' Finally, peace of mind'
					]}
					image="/scam-sensei/p-card-1.svg"
				/>

				<ProtectionCard
					title="For Independent Seniors"
					quote="Stay Independent. Stay in Control"
					,
					benefits={[
						'Outsmart modern scammers',
						'Real-world scam drills',
						'Private, no-judgment learning'
					]}
					image="/scam-sensei/p-card-2.svg"
				/>

				<ProtectionCard
					title="For Parents of Teens"
					quote="Equip Your Teen for a Dangerous Digital World"
					,
					benefits={[
						' Safer social media & gaming',
						'Build lasting critical thinking',
						'Protection without arguments'
					]}
					image="/scam-sensei/p-card-3.svg"
				/>
			</div>

			<!-- Mobile Protection Cards Carousel -->
			<div class="mobile-protection-carousel">
				<ProtectionCarousel />
			</div>
		</div>
	</div>
</section>

<section class="protection-section-3">
	<div class="container content-3">
		<div class="p-3-bottom">
			<div class="p-bottom-3-left">
				<div class="p-button">
					<button class="p-btn btn">Data Removal</button>
				</div>
				<h2>We get your family's data deleted from broker sites</h2>
				<p class="">
					Beyond scam training, Scam Sensei actively protects your family's information.
				</p>
				<h4>We automatically</h4>

				<!-- Desktop version -->
				<div class="desktop-data-removal">
					<div class="p-b-3-card">
						<img src="/scam-sensei/blur-icon-1.svg" alt="blur-icon-1" />
						<div class="p-3-content">
							<p>Scan data broker sites every 90 days</p>
						</div>
					</div>
					<div class="p-b-3-card">
						<img src="/scam-sensei/blur-icon-2.svg" alt="blur-icon-3" />
						<div class="p-3-content">
							<p>Submit removal requests for your entire family</p>
						</div>
					</div>
					<div class="p-b-3-card">
						<img src="/scam-sensei/blur-icon-3.svg" alt="blur-icon-2" />
						<div class="p-3-content">
							<p>Monitor for new data leaks and respond immediately</p>
						</div>
					</div>
					<div class="p-b-3-card">
						<img src="/scam-sensei/blur-icon-4.svg" alt="blur-icon-3" />
						<div class="p-3-content">
							<p>Send you confirmation when your data is successfully removed</p>
						</div>
					</div>
				</div>

				<!-- Mobile carousel version -->
				<div class="mobile-data-removal">
					<div class="data-removal-carousel" bind:this={dataRemovalCarousel}>
						<div class="carousel-track-vertical">
							<!-- Slide 1: cards 1-2 -->
							<div class="carousel-group">
								<div class="p-b-3-card">
									<img src="/scam-sensei/blur-icon-1.svg" alt="blur-icon-1" />
									<div class="p-3-content">
										<p>Scan data broker sites every 90 days</p>
									</div>
								</div>
								<div class="p-b-3-card">
									<img src="/scam-sensei/blur-icon-2.svg" alt="blur-icon-3" />
									<div class="p-3-content">
										<p>Submit removal requests for your entire family</p>
									</div>
								</div>
							</div>

							<!-- Slide 2: cards 3-4 -->
							<div class="carousel-group">
								<div class="p-b-3-card">
									<img src="/scam-sensei/blur-icon-3.svg" alt="blur-icon-2" />
									<div class="p-3-content">
										<p>Monitor for new data leaks and respond immediately</p>
									</div>
								</div>
								<div class="p-b-3-card">
									<img src="/scam-sensei/blur-icon-4.svg" alt="blur-icon-3" />
									<div class="p-3-content">
										<p>Send you confirmation when your data is successfully removed</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					<!-- Dots for mobile -->
					<div class="carousel-dots-vertical">
						{#each [0, 1] as index}
							<button
								class="dot {dataRemovalCurrentIndex === index ? 'active' : ''}"
								onclick={() => goToDataRemovalSlide(index)}
							></button>
						{/each}
					</div>
				</div>
				<button
					onclick={() => {
						window.location.href = '#subscription';
					}}
					id="data-removal-btn"
					class="btn btn-lg btn-secondary main-btn"
					>Start Data Removal
				</button>
				<div class="p-bottom-3-right">
					<img src="/images/blur-person.png" alt="person" class="blur-person-2" />
				</div>
				<img src="/images/blur-person.png" alt="person" class="blur-person-1" />
			</div>
		</div>
	</div>
</section>

<section class="step-section">
	<div class="container">
		<div class="step-header">
			<h2>Getting Started Is Easier Than Ordering Coffee</h2>
			<p class="step-p-1">Your 5-Step Journey to Family Protection</p>
		</div>

		<div class="steps-wrapper">
			<div class="steps-container">
				<div class="timeline-line-2"></div>
				<div class="timeline-line"></div>
				<!-- Step 1 -->
				<div class="step">
					<div class="step-number">1</div>

					<div class="step-icon">
						<img src="/scam-sensei/step-1.svg" alt="step-1" />
					</div>
					<div class="step-title">Choose Your Protection Focus</div>
					<div class="step-desc">
						Tell us who you're protecting - yourself, elderly parents, or teenagers. We customize
						everything for their specific needs.
					</div>
				</div>

				<!-- Step 2 -->

				<div class="step-wrapper">
					<div class="step-number-2">2</div>

					<div class="step hidden">
						<div class="step-number">2</div>
						<div class="step-icon">
							<img src="/scam-sensei/step-2.svg" alt="step-1" />
						</div>
						<div class="step-title">Pick Your Training Channels</div>
						<div class="step-desc">
							Select which ways your family prefers to communicate - text messages, emails, or phone
							calls. We'll practice through those channels
						</div>
					</div>
				</div>
				<!-- Step 3 -->
				<div class="step-wrapper">
					<div class="step-number-2">3</div>
					<div class="step hidden">
						<div class="step-number">3</div>
						<div class="step-icon">
							<img src="/scam-sensei/step-3.svg" alt="step-1" />
						</div>
						<div class="step-title">Scam Drills Go Live</div>
						<div class="step-desc">
							Receive simple, clearly-marked training scenarios that gradually build recognition
							skills. No pressure, no confusion.
						</div>
					</div>
				</div>

				<!-- Step 4 -->

				<div class="step-wrapper">
					<div class="step-number-2">4</div>
					<div class="step hidden">
						<div class="step-number">4</div>
						<div class="step-icon">
							<img src="/scam-sensei/step-4.svg" alt="step-1" />
						</div>
						<div class="step-title">Watch Progress Build</div>
						<div class="step-desc">
							See real improvement through easy-to-understand reports. Celebrate wins and identify
							areas for a little extra practice.
						</div>
					</div>
				</div>

				<!-- Step 5 -->
				<div class="step-wrapper">
					<div class="step-number-2">5</div>
					<div class="step hidden">
						<div class="step-number">5</div>
						<div class="step-icon">
							<img src="/scam-sensei/step-5.svg" alt="step-1" />
						</div>
						<div class="step-title">24/7 Instant Support</div>
						<div class="step-desc">
							If you ever run into something suspicious in real life, just call our toll-free <span
								class="step-span"
								>Unscammy Live Companion
							</span> line for instant verification and guidance.
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="carousel-section">
			<CaraouselSection />
		</div>
	</div>
</section>

<section id="subscription" class="subscription-section">
	<div class="sub-container container">
		<div class="sub-top">
			<div class="sub-top-left">
				<h2>Choose Your Family's Protection Level</h2>
			</div>
			<div class="sub-top-right">
				<p>
					Get complete protection with AI training, deepfake call defense, personal data cleanup,
					scam insurance, and real-time support.
				</p>
			</div>
		</div>
		<!-- desktop -->
		<div class="price-card desktop-subscription">
			<PriceCard
				title={plans?.planA?.features?.name || 'Basic Plan'}
				description={plans?.planA?.features?.description || '-----'}
				price={plans?.planA?.price}
				originalPrice={plans?.planA?.originalPrice}
				hasDiscount={plans?.planA?.hasDiscount}
				currency_symbol={plans?.currency_symbol}
				uuid={plans?.planA?.plan_uuid}
				countryCode={plans?.countryCode}
				totalOff={plans?.planA?.totalOff.toFixed(2)}
				monthlyAmount={plans?.planA?.monthlyAmount.toFixed(2)}
				{loading}
			/>
			<div class="f-card"><FeatureCard /></div>

			<PriceCard_2
				title={plans?.planB?.features?.name || '------'}
				description={plans?.planB?.features?.description || 'Premium Plan'}
				price={plans?.planB?.price}
				originalPrice={plans?.planB?.originalPrice}
				hasDiscount={plans?.planB?.hasDiscount}
				currency_symbol={plans?.currency_symbol}
				uuid={plans?.planB?.plan_uuid}
				countryCode={plans?.countryCode}
				{loading}
				totalOff={plans?.planB?.totalOff.toFixed(2)}
				monthlyAmount={plans?.planB?.monthlyAmount.toFixed(2)}
			/>
		</div>

		<!-- mobile -->
		<div class="mobile-subscription">
			<div class="features-section">
				<h4>Features you get</h4>
				<ul>
					{#each features as feature}
						<li>
							<img src="/scam-sensei/list-icon.svg" alt="" />
							<span>{feature}</span>
						</li>
					{/each}
				</ul>
			</div>

			<!-- ✅ Price Cards Carousel -->
			<div class="pricecards-carousel" bind:this={priceCarousel}>
				<div class="carousel-track">
					<div class="carousel-slide">
						<PriceCard_mob
							title={plans?.planA?.features?.name || 'Basic Plan'}
							description={plans?.planA?.features?.description || '-----'}
							price={plans?.planA?.price}
							originalPrice={plans?.planA?.originalPrice}
							hasDiscount={plans?.planA?.hasDiscount}
							currency_symbol={plans?.currency_symbol}
							uuid={plans?.planA?.plan_uuid}
							countryCode={plans?.countryCode}
							totalOff={plans?.planA?.totalOff.toFixed(2)}
							monthlyAmount={plans?.planA?.monthlyAmount.toFixed(2)}
							{loading}
						/>
					</div>

					<div class="carousel-slide">
						<PriceCard_2_mob
							title={plans?.planB?.features?.name || '------'}
							description={plans?.planB?.features?.description || 'Premium Plan'}
							price={plans?.planB?.price}
							originalPrice={plans?.planB?.originalPrice}
							hasDiscount={plans?.planB?.hasDiscount}
							currency_symbol={plans?.currency_symbol}
							uuid={plans?.planB?.plan_uuid}
							countryCode={plans?.countryCode}
							totalOff={plans?.planB?.totalOff.toFixed(2)}
							monthlyAmount={plans?.planB?.monthlyAmount.toFixed(2)}
							{loading}
						/>
					</div>
				</div>
			</div>

			<!-- Optional navigation dots -->
			<div class="carousel-dots">
				{#each [0, 1] as index}
					<button
						class="dot {priceCurrentIndex === index ? 'active' : ''}"
						onclick={() => goToPriceSlide(index)}
					></button>
				{/each}
			</div>
		</div>
	</div>
</section>
<section class="protection-section">
	<div class="container">
		<div class="protection-top">
			<button class="p-btn btn"> Advance Protection</button>
			<h2>The Simple Solution That Actually Works</h2>
			<h4>Think of it like a fire drill for scams.</h4>
			<p>Instead of just talking about danger, we practice escaping it</p>
		</div>
		<div class="protection-content">
			<div class="protection-left">
				<img class="hero-img-2" src="/images/hero-img-2.png" alt="hero-2" />
				<!-- <img src="/scam-sensei/green-shadow.svg" alt="green-shadow" class="green-shadow"> -->
			</div>
			<div class="protection-right">
				<div class="solution-body">
					<p>
						Scam Sensei sends your family safe, realistic AI scam simulations via text, email, and
						phone, helping them recognize threats and build the instinct to spot manipulation.
					</p>
				</div>
				<div class="desktop protection-cards-2">
					<div class="protection-card">
						<img src="/scam-sensei/green-icon.svg" alt="green-icon" />
						<div class="card-content">
							<p class="card-p">No complicated software to learn</p>
						</div>
					</div>
					<div class="protection-card">
						<img src="/scam-sensei/green-icon.svg" alt="green-icon" />

						<div class="card-content">
							<p class="card-p">No tech skills required</p>
						</div>
					</div>
					<div class="protection-card">
						<img src="/scam-sensei/green-icon.svg" alt="green-icon" />

						<div class="card-content">
							<p class="card-p">Works on any phone or email</p>
						</div>
					</div>
					<div class="protection-card">
						<img src="/scam-sensei/green-icon.svg" alt="green-icon" />

						<div class="card-content">
							<p class="card-p">Fits right into your daily routine</p>
						</div>
					</div>
				</div>

				<div class="mobile">
					<div class="des-drill protection-cards-2" bind:this={protectionCarousel}>
						<div class="carousel-track-vertical">
							<!-- Slide 1: cards 1-2 -->
							<div class="carousel-group">
								<div class="protection-card">
									<img src="/scam-sensei/green-icon.svg" alt="green-icon" />
									<div class="card-content">
										<p class="card-p">No complicated software to learn</p>
									</div>
								</div>
								<div class="protection-card">
									<img src="/scam-sensei/green-icon.svg" alt="green-icon" />
									<div class="card-content">
										<p class="card-p">No tech skills required</p>
									</div>
								</div>
							</div>

							<!-- Slide 2: cards 3-4 -->
							<div class="carousel-group">
								<div class="protection-card">
									<img src="/scam-sensei/green-icon.svg" alt="green-icon" />
									<div class="card-content">
										<p class="card-p">Works on any phone or email</p>
									</div>
								</div>
								<div class="protection-card">
									<img src="/scam-sensei/green-icon.svg" alt="green-icon" />
									<div class="card-content">
										<p class="card-p">Fits right into your daily routine</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					<!-- Dots for mobile -->
					<div class="carousel-dots-vertical">
						{#each [0, 1] as index}
							<button
								class="dot {protectionCurrentIndex === index ? 'active' : ''}"
								onclick={() => goToProtectionSlide(index)}
							></button>
						{/each}
					</div>
				</div>

				<div class="protection-bottom">
					<p>
						It's as simple as getting a text message - but instead of falling for a scam, you're
						learning to spot one.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="scam-cover">
	<div class="container cover-content">
		<div class="cover-left protection-right">
			<button class="p-btn btn"> Scam Scenarios We Cover</button>
			<h2>Train Against the Scams That Actually Happen</h2>
			<p>
				Practice with real-world scam scenarios like fake calls, phishing texts, and deepfake
				voices—so you're prepared when it counts.
			</p>
			<!-- Desktop version -->
			<div class="desktop-scam-scenarios des-deepfake protection-cards">
				<div class="cover-card protection-card">
					<img src="/scam-sensei/deepfake.svg" alt="deepfake" />
					<div class="card-content">
						<h4>Deepfake child voice scam</h4>
						<p>Fake voices, emotional</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<img src="/scam-sensei/fbi.svg" alt="irs-fbi" />
					<div class="card-content">
						<h4>IRS/FBI calls</h4>
						<p>Threats from fake authorities</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<img src="/scam-sensei/paypal.svg" alt="" />
					<div class="card-content">
						<h4>PayPal/phishing links</h4>
						<p>Click traps steal data</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<img src="/scam-sensei/chrity.svg" alt="charity" />
					<div class="card-content">
						<h4>Charity scams</h4>
						<p>Fake causes, real theft</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<img src="/scam-sensei/job.svg" alt="job" />
					<div class="card-content">
						<h4>Job offers</h4>
						<p>Scam jobs steal info</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<img src="/scam-sensei/fraud.svg" alt="investment" />
					<div class="card-content">
						<h4>Investment fraud</h4>
						<p>Promises hide financial traps</p>
					</div>
				</div>
			</div>

			<!-- Mobile carousel version -->
			<div class="mobile-scam-scenarios">
				<div class="scam-scenarios-carousel" bind:this={scamScenariosCarousel}>
					<div class="carousel-track-vertical">
						<!-- Slide 1: Deepfake -->
						<div class="carousel-group">
							<div class="cover-card protection-card">
								<img src="/scam-sensei/deepfake.svg" alt="deepfake" />
								<div class="card-content">
									<h4>Deepfake child voice scam</h4>
									<p>Fake voices, emotional</p>
								</div>
							</div>
						</div>

						<!-- Slide 2: IRS/FBI -->
						<div class="carousel-group">
							<div class="cover-card protection-card">
								<img src="/scam-sensei/fbi.svg" alt="irs-fbi" />
								<div class="card-content">
									<h4>IRS/FBI calls</h4>
									<p>Threats from fake authorities</p>
								</div>
							</div>
						</div>

						<!-- Slide 3: PayPal -->
						<div class="carousel-group">
							<div class="cover-card protection-card">
								<img src="/scam-sensei/paypal.svg" alt="" />
								<div class="card-content">
									<h4>PayPal/phishing links</h4>
									<p>Click traps steal data</p>
								</div>
							</div>
						</div>

						<!-- Slide 4: Charity -->
						<div class="carousel-group">
							<div class="cover-card protection-card">
								<img src="/scam-sensei/chrity.svg" alt="charity" />
								<div class="card-content">
									<h4>Charity scams</h4>
									<p>Fake causes, real theft</p>
								</div>
							</div>
						</div>

						<!-- Slide 5: Job offers -->
						<div class="carousel-group">
							<div class="cover-card protection-card">
								<img src="/scam-sensei/job.svg" alt="job" />
								<div class="card-content">
									<h4>Job offers</h4>
									<p>Scam jobs steal info</p>
								</div>
							</div>
						</div>

						<!-- Slide 6: Investment fraud -->
						<div class="carousel-group">
							<div class="cover-card protection-card">
								<img src="/scam-sensei/fraud.svg" alt="investment" />
								<div class="card-content">
									<h4>Investment fraud</h4>
									<p>Promises hide financial traps</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Dots for mobile -->
				<div class="carousel-dots-vertical">
					{#each [0, 1, 2, 3, 4, 5] as index}
						<button
							class="dot {scamScenariosCurrentIndex === index ? 'active' : ''}"
							onclick={() => goToScamScenariosSlide(index)}
						></button>
					{/each}
				</div>
			</div>
		</div>
		<div class="cover-right">
			<img src="/scam-sensei/scamSvg.svg" alt="" />
		</div>
	</div>
</section>

<section class="feedback-section">
	<div class="feedback-content container">
		<div class="feedback-top">
			<button class="p-btn btn"> Testimonials</button>
			<h2>Trusted by Families Like Yours</h2>
			<p>
				Discover what our clients have to say about their experiences with us. Their honest feedback
				drives our commitment to excellence and continuous improvement.
			</p>
		</div>

		<div class="feedback-cards">
			<!-- <FeedbackCard />
		
		
			<FeedbackCard />
	
		
			<FeedbackCard /> -->

			<div class="carousel carousel-wrapper" bind:this={container}>
				{#each testimonials as testimonial, index}
					<div class="feedback-card {index === activeIndex ? 'active' : 'not-active'}">
						<div class="testimonial-card" key={index}>
							<div class="testimonial-header">
								<img src="/scam-sensei/quote.svg" alt="" />
								<div class="google">
									<div>
										{#if testimonial.rating?.rating_count != null}
											<div class="stars">
												{#each getStars(testimonial.rating.rating_count) as star}
													{#if star === 'full'}
														<img
															width="24"
															height="24"
															src="https://img.icons8.com/fluency/24/star--v1.png"
															alt="star--v1"
														/>
													{:else if star === 'half'}
														<img
															width="24"
															height="24"
															src="https://img.icons8.com/fluency/48/star-half-empty.png"
															alt="star-half-empty"
														/>
													{:else}
														{''}
													{/if}
												{/each}
											</div>
										{:else}
											<span class="no-rating">No rating</span>
										{/if}
									</div>
									<img src="/scam-sensei/google.svg" alt="" />
								</div>
							</div>
							<p class="testimonial-text">
								{#if testimonial.description.length > MAX_LENGTH}
									{#if expanded[index]}
										{testimonial.description}
										<button class="see-less" type="button" onclick={() => toggleExpand(index)}>
											see less</button
										>
									{:else}
										{testimonial.description.slice(0, MAX_LENGTH)}...

										<button class="see-more" onclick={() => toggleExpand(index)}> see more</button>
									{/if}
								{:else}
									{testimonial.description}
								{/if}
							</p>
							<div class="testimonial-footer">
								<img width="24" height="24" src="/images/user.png" alt="testimonial" />
								<div class="user-info">
									<span class="user-name">{testimonial.writer}</span>
									<span class="user-role">Marketing Manager of Upnow</span>
								</div>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
		<div class="arrows">
			<div
				class="arrow-btn"
				class:clicked={leftClicked}
				onclick={scrollPrev}
				role="button"
				tabindex="0"
				onkeydown={(e) => null}
			>
				<!-- {#key leftClicked} -->
				<!-- {#if leftClicked} -->
				<img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
				<!-- {:else}
						<img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
					{/if} -->
				<!-- {/key} -->
			</div>

			<div
				class="arrow-btn right-arrow"
				class:clicked={rightClicked}
				onclick={scrollNext}
				role="button"
				tabindex="0"
				onkeydown={(e) => null}
			>
				<!-- {#key rightClicked} -->
				<!-- {#if rightClicked} -->
				<img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
				<!-- {:else}
						<img src="/scam-sensei/left-arrow.svg" alt="Right arrow" class="right-arrow" />
					{/if} -->
				<!-- {/key} -->
			</div>
		</div>
	</div>
</section>

<section class="accordion-section">
	<div class="container a-section">
		<div class="a-left">
			<div class="a-top">
				<button style="margin-bottom: 1rem; text-align: center;" class="p-btn btn"
					>Answers Made Easy</button
				>
				<h1>Questions? We've Got Answers</h1>
			</div>
			<p class="a-para">
				Got a concern or need clarity? Our team is ready with quick, clear answers to help you stay
				safe.
			</p>
			<div style="width: 100%;" class="p-button">
				<button
					onclick={() => {
						window.location.href = '#subscription';
					}}
					class="btn btn-lg btn-secondary main-btn"
					>Get Started <svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<g clip-path="url(#clip0_5221_9539)">
							<path
								d="M16.172 10.9997L10.808 5.63568L12.222 4.22168L20 11.9997L12.222 19.7777L10.808 18.3637L16.172 12.9997H4V10.9997H16.172Z"
								fill="white"
							/>
						</g>
						<defs>
							<clipPath id="clip0_5221_9539">
								<rect width="24" height="24" fill="white" />
							</clipPath>
						</defs>
					</svg>
				</button>
			</div>
		</div>
		<div class="b-left">
			<div class="accordion">
				<div class="accordion-item" class:open={openIndex === 0}>
					<div
						class="accordion-header"
						onclick={() => toggleAccordion(0)}
						role="button"
						tabindex="0"
					>
						Will this confuse my elderly parent who isn't good with technology?
						<span class="arrow">
							<img
								width="24"
								height="24"
								src={openIndex === 0 ? '/scam-sensei/minus.svg' : '/scam-sensei/plus.svg'}
								alt="expand-arrow--v2"
							/>
						</span>
					</div>
					<div class="accordion-content">
						Not at all! Training comes through regular text messages and emails - no apps to
						download or passwords to remember. Everything is clearly marked as "SCAM SENSEI
						TRAINING."
					</div>
				</div>

				<div class="accordion-item" class:open={openIndex === 1}>
					<div
						class="accordion-header"
						onclick={() => toggleAccordion(1)}
						role="button"
						tabindex="1"
					>
						What if someone thinks a training scenario is real?
						<span class="arrow">
							<img
								width="24"
								height="24"
								src={openIndex === 1 ? '/scam-sensei/minus.svg' : '/scam-sensei/plus.svg'}
								alt="expand-arrow--v2"
							/>
						</span>
					</div>
					<div class="accordion-content">
						If someone falls for a training scenario thinking its real they will simply receive a
						notification and tips for future prevention. Plus, our 24/7 toll free live companion is
						always available to help if anyone gets confused.
					</div>
				</div>

				<div class="accordion-item" class:open={openIndex === 2}>
					<div
						class="accordion-header"
						onclick={() => toggleAccordion(2)}
						role="button"
						tabindex="2"
					>
						How quickly will we see results?
						<span class="arrow">
							<img
								width="24"
								height="24"
								src={openIndex === 2 ? '/scam-sensei/minus.svg' : '/scam-sensei/plus.svg'}
								alt="expand-arrow--v2"
							/>
						</span>
					</div>
					<div class="accordion-content">
						mob-drillhe first week. Real confidence builds over 30 days of consistent practice.
					</div>
				</div>

				<div class="accordion-item" class:open={openIndex === 3}>
					<div
						class="accordion-header"
						onclick={() => toggleAccordion(3)}
						role="button"
						tabindex="3"
					>
						Is this really necessary for teenagers?
						<span class="arrow">
							<img
								width="24"
								height="24"
								src={openIndex === 3 ? '/scam-sensei/minus.svg' : '/scam-sensei/plus.svg'}
								alt="expand-arrow--v2"
							/>
						</span>
					</div>
					<div class="accordion-content">
						Absolutely. Teen scam losses increased 200% in 2024, especially around fake investments
						and social media schemes. We make the training engaging, not preachy.
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	@import url('https://fonts.cdnfonts.com/css/satoshi');
	:root {
		scroll-behavior: smooth;
	}

	section {
		font-family: 'Satoshi', sans-serif !important;
	}

	.container {
		max-width: 1200px; /* limits how wide it can stretch */
		margin: 0 auto; /* centers the container */
		padding: 5rem 0; /* adds horizontal spacing */
		width: 100%; /* full width up to max */
	}
	.scam-cover .container {
		padding: 3rem 0 !important;
	}

	.main-section {
		background: url('/scam-sensei/main-sec-bg.svg') no-repeat center center;
		background-size: cover;
		background-position: center;
		height: 100%;
		width: 100%;
	}
	button {
		width: fit-content;
	}
	.p-btn {
		background-color: rgba(255, 255, 255, 1);
		border: 1px solid rgba(39, 102, 220, 0.2);
		color: var(--blue-color);
		font-weight: 500;
		font-size: 18px;
		box-shadow: 0px 10px 18px 0px rgba(58, 76, 146, 0.1) !important;
		box-shadow: 0px 2px 6px 0px rgba(44, 58, 114, 0.05) !important;
		box-shadow: 0px 0px 1px 0px rgba(44, 58, 114, 0.05) !important;
	}

	.card-p {
		color: #1e1d27 !important;
		font-weight: 500 !important;
		font-size: 18px !important;
	}
	.main-btn {
		font-weight: 700;
		font-size: 18px;
		margin: 15px 0 0 0;
	}
	.top-left h2,
	.top-left p,
	.top-left h4 {
		color: #ffffff;
	}
	h2 {
		color: #1e1d27;
		margin: 7px 0 6px 0;
	}
	p {
		font-size: 16px;
		color: var(--light-gray);
	}
	.main-content {
		height: 100%;
	}
	.main-top {
		display: flex;
		justify-content: space-between;
		height: 100%;
	}
	.top-left {
		width: 49%;
	}
	.top-right {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 30px;
		position: relative;
		padding: 40px 0 0 0;

		width: 43%;
	}
	.circle-1 {
		position: absolute;
		top: 10%;
		right: -8%;
		z-index: 1;
	}
	.circle-2 {
		position: absolute;
		bottom: 2%;
		left: -8%;
		z-index: 1;
	}

	.protection-section {
		background: url('/scam-sensei/protection-sectionmob-drill-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		height: 100%;
		width: 100%;
	}
	.protection-content {
		display: flex;
		justify-content: center;

		gap: 4rem;
	}
	.protection-left {
		position: relative;
	}
	.hero-img-2 {
		z-index: 100 !important;
	}

	.protection-right {
		display: flex;
		flex-direction: column;
	}
	.protection-cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
		gap: 20px;
		margin-top: 20px;
	}
	.protection-cards-2 {
		display: grid;
		grid-template-columns: 1fr;
		gap: 20px;
		margin-top: 20px;
		column-span: 12;
	}
	.protection-card {
		display: flex;
		align-items: center;
		gap: 1rem;
		background-color: #ffffff;
		padding: 1rem;
		border-radius: 10px;
		column-span: 12;
		page-break-inside: avoid;
		page-break-after: avoid;
		page-break-before: avoid;
		box-shadow: 0px 4px 4px 0px #23286914;
		margin-bottom: 1rem;
	}
	.protection-card p {
		font-size: 14px;
		font-weight: 500;
		color: var(--light-gray);
	}

	.protection-section-2 {
		background-image: url('/scam-sensei/protect-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		height: 100%;
		width: 100%;
	}
	.step-section {
		background-image: url('/scam-sensei/card-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		height: 100%;
		width: 100%;
		margin-top: -10px;
		text-align: center;
	}
	.step-header {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		margin-bottom: 20px;
	}
	.step-p {
		width: 70%;
		text-align: center;

		font-weight: 500;
		font-size: 16px;
	}
	.step-p-1 {
		text-align: center;
		color: #2766dc;
		font-weight: 500;
		font-size: 16px;
		text-transform: uppercase;
	}

	.sub-container {
		background-image: url('/scam-sensei/subscription-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		border-radius: 30px;

		margin-top: 0;
		padding: 70px 70px 60px 70px;
	}

	.subscription-section {
		padding-bottom: 20px;
	}
	.sub-top {
		display: flex;
		align-items: center;

		gap: 20px;
	}
	.sub-top h2 {
		color: #ffffff;
	}
	.sub-top-left {
		width: 40%;
	}
	.sub-top-right {
		width: 50%;
		display: flex;
		flex-direction: column;

		gap: 14px;
	}
	.sub-top-right p {
		color: #ffffff;
	}
	.price-card {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr; /* middle is 2x wider */
		gap: 0; /* zero spacing between grid items */
		margin-top: 40px;
	}

	.f-card {
		margin-right: -16px;
	}

	.f-card {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
	}

	.scam-cover {
		background-image: url('/scam-sensei/scam-cover.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		height: 100%;
		width: 100%;
	}
	.cover-content {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.cover-left {
		width: 55%;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.cover-right {
		width: 40%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.cover-card {
		box-shadow: 14px 82px 22px 0px rgba(69, 69, 69, 0.04);

		backdrop-filter: blur(43px);
		background-color: #f0f7fe;
		border: 1.6px solid rgba(255, 255, 255, 1);
		padding: 18px 14px;
	}

	.feedback-section {
		background-image: url('/scam-sensei/feedback.svg');
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center;
		height: 100%;
		width: 100%;
	}
	.feedback-content {
		display: flex;
		flex-direction: column;

		justify-content: center;
	}
	.feedback-top {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.feedback-top p {
		width: 60%;
		text-align: center;
	}

	.feedback-cards {
		display: grid;
		margin-top: 20px;
		grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
		align-items: center;
		row-gap: 12px;
		justify-content: center; /* 👈 This centers the grid items */
	}
	.arrows {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 22px;
		margin-top: 20px;
		pointer-events: none;
		width: 100%;
	}
	.arrows img {
		cursor: pointer;
		pointer-events: auto;
	}

	.protection-section-3 {
		background-image: url('/scam-sensei/protection-3.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
	}
	.p-b-3-card {
		column-count: 12;
		display: flex;
		align-items: center;
		gap: 20px;
		width: 450px;
		padding: 1rem;
	}

	.p-b-3-card p {
		font-size: 18px;
	}
	.p-b-3-card {
		background-color: #ffffff;
		box-shadow: 0px 4px 4px 0px rgba(35, 40, 105, 0.08);
		border-radius: 8px;
		margin-bottom: 10px;
	}
	.p-3-bottom {
		display: flex;
		gap: 8rem;
		position: relative;
	}
	.p-bottom-3-right {
		display: flex;
	}
	.p-bottom-3-right {
		position: relative;
	}
	.blur-person-1 {
		position: absolute;
		top: 50%;
		left: 80%;
		transform: translate(-50%, -50%);
		width: 100%;
		height: 100%;
		object-fit: contain;
		z-index: 1;
	}
	.blur-person-2 {
		display: none;
	}

	.alert-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.carousel-wrapper {
		overflow: hidden;
		width: 100%;
		position: relative;
		border-radius: 8px;
	}

	.alert-section .container {
		padding: 2rem;
	}
	.alert-section {
		background-image: url('/scam-sensei/alert-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		height: 100%;
		width: 100%;
	}

	/* new css */

	/* frustrating truth */
	.Prob-p p:last-child {
		border-radius: 10px;
		padding: 18px 22px;
		/* margin: 20px 0; */
		color: #ffffff;
		font-size: 16px;
		line-height: 1.5;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
		box-shadow:
			0 0 10px rgba(74, 158, 255, 0.25),
			inset 0 0 6px rgba(255, 255, 255, 0.05);
		position: relative;
		backdrop-filter: blur(372.789px);
	}

	.Prob-p p:last-child::before {
		content: '';
		position: absolute;

		pointer-events: none;
	}

	.Prob-p p:last-child .frustrating-truth {
		color: #ffffff;
		font-weight: 700;
		font-size: 18px;
	}

	.Prob-p {
		margin: 20px 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.Prob-li {
		color: #ffffff;
		font-weight: 500;
		list-style-type: disc;
		margin-left: 20px;
		margin-bottom: 8px;
	}

	.glass-card {
		position: relative;
		background: rgba(255, 255, 255, 0.05);
		border: 0.93px solid rgba(255, 255, 255, 0.3);
		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(20px);
		border-radius: 15px;
		padding: 40px 60px;
		text-align: center;
		color: #ffffff;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
		height: 80%;
		width: 100%;
		z-index: 10;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.glass-card p {
		font-size: 24px;
		font-weight: 500;
		margin-bottom: 10px;
		color: #ffffff;
	}

	.glass-card h1 {
		font-size: 90px;
		margin: 0;
		font-weight: 700;
		color: #ffffff;
	}

	.protection-content-1 {
		display: flex;

		justify-content: space-between;
		align-items: center;
	}
	.btn {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.protection-top {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		margin-bottom: 40px;
	}
	.protection-top h4,
	.p-bottom-3-left h4 {
		font-size: 18px;
		font-weight: 700;
		color: #2766dc;
		margin: 1rem 0;
		text-transform: uppercase;
	}
	.protection-top h4 {
		text-align: center;
	}
	.protection-top p,
	.p-bottom-3-left p,
	.cover-left p,
	.feedback-top p {
		font-size: 16px;
		font-weight: 500;
		color: #6b7782;
	}
	.protection-bottom {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
		background: linear-gradient(
			180deg,
			rgba(226, 244, 254, 0.3) 0%,
			rgba(173, 245, 254, 0.168) 100%
		);
		border: 1px solid;
		border-image-source: linear-gradient(180deg, #e2f4fe 0%, rgba(173, 245, 254, 0.56) 100%);
		border-radius: 10px;
		margin-top: 1rem;
	}
	.protection-bottom p {
		font-size: 16px;
		font-weight: 500;
		color: #6b7782;
	}
	.p-3-content p {
		font-size: 18px;
		font-weight: 500;
		color: #1e1d27;
	}
	.a-left {
		width: 35% !important;
	}

	.mobile-subscription {
		display: none;
	}
	.carousel-section {
		display: none;
	}

	.timeline-line {
		position: absolute;
		top: -20%;
		left: 11%;
		width: 77.5%;
		transform: scaleX(0);
		transform-origin: left;
		height: 4px;
		background-color: #085edb !important;
		z-index: 2;
		transition: transform 0.8s ease-in-out;
	}
	.mob-deepfake,
	.mob-drill {
		display: none !important;
	}

	@media (max-width: 1200px) {
		.sub-container {
			border-radius: 0px;
		}
		.steps-wrapper {
			display: none;
		}
		.carousel-section {
			display: block;
		}

		.scam-cover .container {
			padding: 4rem 2rem 4rem 2rem;
		}
		.container {
			padding: 4rem 2rem;
		}
		.step-p {
			width: 60%;
		}
		.protection-content {
			gap: 2rem;
		}

		.protection-left {
			margin-top: 40px;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative !important;
		}

		.protection-left img {
			width: 100%;
		}
		.protection-right {
			width: 50%;
		}

		.steps-wrapper {
			padding: 4rem 2rem;
		}
	}

	@media (max-width: 1180px) {
		.timeline-line,
		.timeline-line-2,
		.step-number,
		.step-number,
		.step-number-2 {
			display: none !important;
		}
		.step {
			opacity: 1;
			visibility: visible;
			transition:
				opacity 0.8s ease,
				visibility 0s linear 0.8s;
		}

		.step:not(.hidden) {
			opacity: 1;
			visibility: visible;
			transition: opacity 0.8s ease;
		}
		.hidden {
			display: block !important;
		}
	}

	@media (max-width: 1100px) {
		.cover-content {
			flex-direction: column-reverse;
			align-items: center;
			justify-content: center;
		}
		.cover-left {
			width: 100%;
			display: flex;
			flex-direction: column;

			justify-content: center;
			text-align: center;
		}

		.steps-wrapper {
			padding: 2rem;
		}
	}
	@media (max-width: 912px) {
		.protection-left img {
			height: 50%;
		}
	}

	@media (max-width: 820px) {
		.protection-content-1 {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}
		.container {
			padding: 3rem 2rem;
		}
		.main-top {
			display: flex;
			flex-direction: column;
			gap: 0px;
			padding-bottom: 20px;
		}
		.top-left {
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}
		.top-right {
			width: 100%;
			height: 100%;
			position: relative;
			padding: 10px 0 0 0;

			display: flex;
			align-items: center;
			justify-content: center;
		}
		.glass-card {
			width: 70%;
		}
		.circle-1 {
			top: 2%;
			right: 8%;
		}
		.circle-2 {
			bottom: -9%;
			left: 8%;
		}

		.protection-left {
			width: 100%;
			margin-top: 40px;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.protection-right {
			width: 100%;
			display: flex;
			flex-direction: column;

			justify-content: center;
		}

		h2 {
			text-align: center;
		}
		p {
			font-size: 14px;
			text-align: center;
		}
		.btn {
			margin-left: auto;
			margin-right: auto;
		}
		.cover-right img {
			width: 160% !important;
		}
	}

	@media (max-width: 475px) {
		.des-deepfake {
			display: none !important;
		}
		.protection-card {
			margin-bottom: 1rem;
		}
		.mob-deepfake {
			display: block !important;
		}
		.cover-right {
			width: 100%;
		}
		.cover-right img {
			width: 100% !important;
			margin-left: -10%;
		}
		.glass-card {
			padding: 20px 10px !important;
		}
		.glass-card h1 {
			font-size: 70px !important;
		}

		.accordion-section .container {
			padding: 3rem 1rem !important;
		}

		.protection-left img {
			max-width: 100%;
			height: auto;
			display: block;
		}
		.testimonial-card {
			width: 330px !important;
			padding: 40px 16px 40px 16px !important;
		}
		.card-content p {
			text-align: center;
		}

		.cover-left {
			text-align: left;
		}

		.price-card {
			padding: 0;
		}
		.desktop-protection-cards {
			display: none !important;
		}
		.protection-cards-grid {
			display: none !important;
		}
		.mobile-protection-carousel {
			display: block !important;
		}
		.desktop-alert-images {
			display: none !important;
		}
		.mobile-alert-carousel {
			display: block !important;
		}
		.steps-wrapper {
			padding: 0rem 0rem !important;
		}
		.price-card {
			padding: 0px 0rem !important;
		}
		.step {
			padding: 1rem !important;
		}
		.p-3-bottom {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 2rem;
		}

		.p-b-3-card {
			width: 330px !important;
			padding: 1rem !important;
		}

		.p-b-3-card p {
			text-align: left;
			font-size: 15px;
		}

		.glass-card {
			width: 100%;
		}
		.circle-1 {
			display: none;
		}
		.circle-2 {
			display: none;
		}
	}

	/* For screens larger than 475px - show desktop protection cards, hide mobile carousel */
	@media (min-width: 476px) {
		.desktop-protection-cards {
			display: block !important;
		}
		.mobile-protection-carousel {
			display: none !important;
		}
		.protection-cards-grid {
			display: grid !important;
		}
		.desktop-alert-images {
			display: flex !important;
		}
		.mobile-alert-carousel {
			display: none !important;
		}
	}

	@media (max-width: 375px) {
		.accordion-section .container {
			padding: 3rem 2rem !important;
		}
		h2 {
			text-align: center;
		}
		p {
			font-size: 14px;
			text-align: center;
		}
		.protection-content {
			display: flex;
			flex-direction: column;
			gap: 80px;
		}
		.protection-left {
			width: 100%;
		}
		.protection-right {
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		.top-left {
			width: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}
		.top-right {
			width: 100%;
			height: 100%;
			position: relative;
			overflow: hidden;
		}

		.top-right img {
			width: 100%;
			height: 100%;
			object-fit: cover;
			display: block;
		}
		.btn {
			padding: var(--padding-10) var(--padding-20);
			font-size: var(--font-size-16);
			height: 40px;
		}
		.protection-left {
			width: 100%;
			position: relative;
		}

		.protection-left img {
			max-width: 100%;
			height: auto;
			display: block;
		}

		.container {
			padding: 2rem 1rem 0.5rem 1rem; /* Adjusted padding for smaller screens */
		}
		.p-3-bottom {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 0rem;
		}
		.p-b-3-card {
			width: 350px;
			padding: 1rem;
		}

		.p-b-3-card p {
			text-align: left;
			font-size: 15px;
		}

		.glass-card {
			width: 100%;
		}
		.circle-1 {
			display: none;
		}
		.circle-2 {
			display: none;
		}
	}

	:root {
		--PrimaryAlphaPRA30: rgba(39, 102, 220, 0.3);
		--PrimaryAlphaPRA05: rgba(39, 102, 220, 0.05);
	}

	.steps-wrapper {
		position: relative;
		max-width: 1200px; /* limits how wide it can stretch */
		margin: 0 auto; /* centers the container */
		padding: 6rem 2rem 0rem 2rem;
		width: 100%; /* full width up to max */
	}

	.steps-container {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 10px;
		position: relative;
		z-index: 1;
		row-gap: 30px;
	}

	.step {
		background-image: url('/scam-sensei/step-card-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;

		flex: 1 1 212px;
		min-width: 212px;
		max-width: 212px;
		min-height: 274px;

		background-color: rgba(255, 255, 255, 1);
		border: 1px solid rgba(8, 94, 219, 1);
		border-radius: 3px 1px 1px 1px; /* top-left: 3px, rest 1px */
		box-shadow:
			0px 2px 6px rgba(56, 127, 245, 0.3),
			0px 13px 12px rgba(56, 127, 245, 0.05);
		padding: 24px 4px 10px 14px;
		position: relative;
		text-align: left;
		border-radius: 12px;
		border-bottom-width: 3px;
	}

	.step-number {
		position: absolute;
		top: -30%;
		left: 38%;
		transform: translateX(-50%);
		background: #085edb;
		color: white;
		font-weight: 700;
		width: 50px;
		height: 50px;
		border-radius: 50%;
		line-height: 50px;
		text-align: center;
		font-size: 26px;
		z-index: 2;
	}

	.step-icon {
		background-color: #007bff;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 15px;
	}

	.step-title {
		font-weight: bold;
		font-size: 22px;
		margin-bottom: 10px;
	}

	.step-desc {
		font-size: 14px;
		color: var(--light-gray);
		font-weight: 500;
		line-height: 22px;
	}

	.timeline-line-2 {
		position: absolute;
		top: -20%;
		left: 11%;
		width: 77.5%;
		height: 4px;
		background-color: #b9bfc7 !important;
		border-radius: 2px;
		z-index: 1; /* Lower z-index than blue line */
	}

	.step {
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 0.8s ease,
			visibility 0s linear 0.8s;
	}

	.step:not(.hidden) {
		opacity: 1;
		visibility: visible;
		transition: opacity 0.8s ease;
	}

	.step-wrapper {
		position: relative;
	}

	.step-number-2 {
		position: absolute;
		top: -29.9%;
		left: 50%;
		transform: translateX(-50%);
		background: #a2a5a833;
		color: #111111;
		width: 50px;
		height: 50px;
		font-size: 26px;
		border-radius: 50%;
		line-height: 50px;
		text-align: center;
		font-weight: 700;
		z-index: 2;
		transition:
			opacity 0.4s ease,
			transform 0.4s ease;
	}

	.step-number {
		opacity: 0;
		transform: scale(0.6);
		transition:
			opacity 0.4s ease,
			transform 0.4s ease;
	}

	.step:not(.hidden) .step-number {
		opacity: 1;
		transform: scale(1);
	}

	@media (max-width: 1200px) {
		.steps-container {
			display: flex;
			justify-content: space-between;
			flex-wrap: nowrap;
			gap: 10px;
			position: relative;
			z-index: 1;
			row-gap: 30px;
			overflow-x: scroll;
			scroll-snap-type: x mandatory;
			overflow-x: auto;
			scroll-snap-align: start;
			scroll-behavior: smooth;
			-webkit-overflow-scrolling: touch;
			scrollbar-width: none;
			-ms-overflow-style: none;
			scroll-snap-stop: always;
		}
	}
	@media (max-width: 1024px) {
		.p-bottom-3-left {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 100%;
		}
		.steps-container {
			justify-content: center;
			gap: 10px;
		}
		.steps-wrapper {
			padding: 0rem;
		}
		.step-p {
			width: 70%;
		}
		.cover-right img {
			width: 120%;
		}

		.main-btn {
			padding: var(--padding-10) var(--padding-20);
			font-size: var(--font-size-16);
			height: 40px;
		}
		.feedback-top p {
			width: 80%;
		}

		/* .timeline-line {
			display: none;
		} */

		.step-number {
			top: -30px;
		}
		.sub-top {
			display: flex;
			flex-direction: column;
		}
		.sub-top-left {
			width: 100%;
			text-align: center;
		}
		.sub-top-right {
			width: 100%;
			display: flex;
			flex-direction: column;

			justify-content: center;
			align-items: center;

			text-align: center;
		}
		.price-card {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 0;
			align-items: stretch; /* Let cards stretch */
			grid-auto-rows: 1fr; /* Equal height rows */
			row-gap: 20px; /* Space between rows */
			padding: 0 1rem;
			margin-top: 2rem;
		}
		.a-section {
			flex-direction: column;
		}
		.a-left {
			width: 100% !important;
		}
		.b-left {
			width: 100% !important;
		}
		.a-top {
			text-align: center;
		}

		.sub-container {
			background-size: cover;
			background-repeat: no-repeat;

			margin-top: 0;
		}
		.p-3-bottom {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 2rem;
		}
		.p-b-3-card {
			width: 650px;
		}

		.p-bottom-3-right {
			display: flex;
			justify-content: center;
		}

		.blur-person-2 {
			display: block;
			width: 100%;
		}
		.blur-person-1 {
			display: none;
		}
		.p-bottom-3-left h4 {
			text-align: center;
		}
		.a-top {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}
		.a-para {
			text-align: center;
		}
		.p-button {
			width: 100%;
			text-align: center;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}
	}
	@media (max-width: 900px) {
		.desktop-subscription {
			display: none;
		}
		.mobile-subscription {
			background-color: #ffffff;
			padding: 1rem 20px;
			border-radius: 16px;
			display: flex !important;
			flex-direction: column !important;

			gap: 2rem !important;

			margin: 2rem auto !important;
		}
		h4 {
			font-size: 20px;
			font-weight: 700;
			margin-bottom: 20px;
			color: #0a2e55;
		}
		.mobile-subscription span {
			font-size: 15px;
			font-weight: 500;
			color: #0a2e55;
		}
		ul {
			display: flex;
			flex-direction: column;
			gap: 15px;
		}
		li {
			display: flex;
			align-items: center;
			gap: 10px;
		}

		/* Ensure bullet points show for Prob-li items */
		.Prob-li {
			list-style-type: disc !important;
			display: list-item !important;
			margin-left: 20px !important;
		}
	}

	@media (max-width: 768px) {
		.protection-content {
			display: flex;
			flex-direction: column;
			gap: 1rem;
		}
		.price-card {
			padding: 0 2rem;
			grid-template-columns: repeat(2, 1fr);
		}

		.f-card {
			display: flex;
			flex-direction: column;
			justify-content: flex-end;
		}
		.step-p {
			width: 100%;
		}
		.feedback-top p {
			width: 100%;
		}
		.p-3-bottom {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 0rem;
		}

		.p-b-3-card {
			width: 590px;
			padding: 2rem;
		}

		.p-b-3-card p {
			text-align: left;
			font-size: 15px;
		}
	}
	@media (max-width: 600px) {
		.step {
			flex: 1 1 100%;
			max-width: 100%;
			padding: 2rem;
			/* text-align: right; */
			width: 54%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			width: 40%;
		}
		.step-desc {
			text-align: left;
			width: 100%;
		}
		.step {
			width: 100%;
		}
		.price-card {
			grid-template-columns: repeat(1, 1fr) !important;
			grid-auto-rows: 0fr;
			row-gap: 2rem;
		}
		.p-b-3-card {
			width: 480px;
		}
	}
	/* 
	accordion stylling */

	.a-section {
		display: flex;
		justify-content: center;

		gap: 20px;
	}
	.a-left {
		width: 50%;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.b-left {
		width: 50%;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.accordion .accordion-item {
		border: 1px solid #eaf1fa;
		box-shadow: 0px 1px 2px 0px #00000005;

		box-shadow: 0px 3px 3px 0px #00000005;

		box-shadow: 0px 7px 4px 0px #00000003;

		box-shadow: 0px 12px 5px 0px #00000000;

		box-shadow: 0px 18px 5px 0px #00000000;
		margin: 0.5rem 0;
		border-radius: 16px;
	}

	.accordion-header {
		cursor: pointer;
		font-weight: 500;
		padding: 16px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 18px;
		color: #1e1d27;
		transition: all 0.3s ease;
	}

	.accordion-content {
		padding: 0 16px 16px 16px;
		font-size: 16px;
		color: #6b7782;
		display: none;
		transition: all 0.3s ease;
		font-weight: 500;
		transform: translateY(-10px);
	}

	.accordion-item.open .accordion-content {
		display: block;
		transform: translateY(0);
		animation: slideDown 0.4s ease;
	}
	.accordion-item.open {
		background: linear-gradient(180deg, #e2f4fe 0%, rgba(173, 245, 254, 0.56) 100%);
	}

	@keyframes slideDown {
		from {
			opacity: 0;
			transform: translateY(-10px);
			max-height: 0;
		}
		to {
			opacity: 1;
			transform: translateY(0);
			max-height: 200px;
		}
	}

	.accordion-item.open {
		background: linear-gradient(180deg, #e2f4fe 0%, rgba(173, 245, 254, 0.56) 100%);
		transition: all 0.3s ease;
	}

	.arrow {
		transition: transform 0.3s ease;
	}

	.arrow {
		transition: transform 0.3s ease;
	}

	.carousel-wrapper {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		overflow: hidden; /* hides any top/bottom overflow */
	}

	.carousel {
		display: flex;
		gap: 2rem;
		overflow-x: auto;
		overflow-y: hidden; /* ensures no vertical scroll */
		scroll-behavior: smooth;
		padding: 2rem;
		scroll-snap-type: x mandatory;

		/* Hide scrollbar */
		-ms-overflow-style: none; /* IE and Edge */
		scrollbar-width: none; /* Firefox */
	}

	.carousel::-webkit-scrollbar {
		display: none; /* Chrome, Safari */
	}
	/* .card {
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		transition: opacity 0.5s ease;
	}

	.card.active {
		opacity: 1;
		visibility: visible;
		pointer-events: auto;
	} */

	.feedback-card {
		scroll-snap-align: center;
		flex: 0 0 auto;
	}
	.testimonial-card {
		border-radius: 16px;
		padding: 40px 24px 40px 40px;
		width: 360px;
		box-shadow: 0px 6px 50px 0px rgba(0, 0, 0, 0.08);

		display: flex;
		flex-direction: column;
		gap: 30px;
		height: 355px;
	}
	.testimonial-text {
		overflow-y: auto;
	}
	.testimonial-text::-webkit-scrollbar {
		display: none; /* Chrome, Safari */
	}

	.testimonial-card:hover {
		transform: scale(1.06);
		transition: transform 0.3s ease-in-out;
	}

	.testimonial-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	p {
		font-weight: 400;

		font-size: 16px;
		color: #6b7782;
	}
	.google {
		display: flex;
		gap: 16px;
		align-items: center;
	}

	.testimonial-footer {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: auto;
	}
	.testimonial-footer img {
		width: 52px;
		height: 52px;
	}

	.user-info {
		display: flex;
		flex-direction: column;
	}

	.user-name {
		font-weight: 500;
		font-size: 16px;
	}

	.user-role {
		font-size: 16px;
		font-weight: 400;
		color: #6b7782;
	}

	.active {
		transform: scale(1.05);
		transition: transform 0.3s ease-in-out;
		background-image: url('/scam-sensei/test-bg.svg');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		border-radius: 16px;
	}
	.not-active {
		background-color: #ffffff;
	}
	.active .user-name,
	.active p,
	.active .user-role,
	.active .no-rating {
		color: #ffffff;
	}

	.right-arrow,
	.left-arrow {
		transform: rotate(180deg);
	}
	.a-para {
		font-weight: 500;
		color: #6b7782;
		font-size: 16px;
	}

	@media screen and (width: 540px) and (height: 720px) {
		.protection-content {
			display: flex;
			flex-direction: column;
			gap: 8rem;
		}
	}

	.see-less,
	.see-more {
		border: none; /* removes border */
		background: none; /* removes background */

		cursor: pointer; /* makes it still clickable */
		color: #cfb832;
		font-weight: 600;
		font-size: 16px;
	}
	.see-less {
		color: #e0535a;
		margin-left: 5px;
	}
	.active .see-less {
		color: #ffffff;
	}
	.accordion-section .container {
		padding: 3rem 2rem 6rem 2rem;
	}

	/* frustrating truth */
	.frustrating-truth {
		font-weight: 600;
		font-size: 16px;
		color: #1e1d27;
	}
	.Prob-p {
		margin: 20px 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.main-sub {
		text-transform: uppercase;
		font-size: 14px;
	}

	.solution-body p {
		font-size: 16px;
		font-weight: 500;
		color: #6b7782;
	}

	.protection-cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
		gap: 30px;
		margin: 40px 0;
		width: 100%;
		justify-items: center;
	}

	.step-span {
		color: #0029c9;
		font-weight: 700;
	}

	@media (max-width: 800px) {
		.main-sub {
			text-align: center !important;
		}
		.mobile-subscription {
			background-color: #ffffff;
			padding: 1rem 20px;
			border-radius: 16px;
			display: flex !important;
			flex-direction: column !important;

			gap: 2rem !important;

			margin: 2rem auto !important;
		}
		h4 {
			font-size: 20px;
			font-weight: 700;
			margin-bottom: 20px;
			color: #0a2e55;
		}
		.mobile-subscription span {
			font-size: 15px;
			font-weight: 500;
			color: #0a2e55;
		}
		ul {
			display: flex;
			flex-direction: column;
			gap: 15px;
		}
		li {
			display: flex;
			align-items: center;
			gap: 10px;
		}

		/* Ensure bullet points show for Prob-li items */
		.Prob-li {
			list-style-type: disc !important;
			display: list-item !important;
			margin-left: 20px !important;
		}
	}

	@media (max-width: 768px) {
		.protection-cards-grid {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.carousel-wrapper {
			height: auto;
		}
	}

	@media (max-width: 480px) {
		.step-header h2 {
			font-size: 1.5rem;
		}

		.step-p {
			font-size: 0.9rem;
		}

		.glass-card {
			width: 100% !important;
		}
		.circle-1 {
			display: none !important;
		}
		.circle-2 {
			display: none !important;
		}
		.protection-left {
			margin-top: 0px;
			display: flex;
			align-items: center;
			justify-content: center;
			position: relative !important;
		}
	}
	.alert-images {
		display: flex;
		gap: 2rem; /* space between left & right */
		align-items: stretch; /* match heights if possible */
		object-fit: contain;
	}

	.big-left {
		flex: 1; /* take full available left side */
		object-fit: cover;
		width: 100%;
		height: auto;
	}

	.right-stack {
		display: flex;
		flex-direction: column; /* stack vertically */
		gap: 2rem;
	}
	.right-stack img {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	/* 📱 Responsive for small screens */
	@media (max-width: 1024px) {
		.alert-images {
			flex-direction: column; /* stack everything vertically */
			align-items: center;
		}

		.big-left,
		.right-stack img {
			width: 100%;
		}

		.right-stack {
			flex-direction: column;
			justify-content: center;
		}
	}
	.p-button {
		background: rgba(255, 255, 255, 0.2);
		backdrop-filter: blur(12px);

		-webkit-backdrop-filter: blur(10px);
		border-radius: 999px;

		/* padding: 6px; */
		width: fit-content;
	}

	.border-gradient {
		background: linear-gradient(to bottom right, #406587, rgba(90, 101, 135, 0));
		padding: 5px;
		display: inline-block;
		border-radius: 16px;
	}

	.mobile-subscription {
		display: none;
	}
	@media (max-width: 475px) {
		.border-gradient {
			display: none !important;
		}
	}
	.pricecards-carousel {
		width: 100%;
		overflow: hidden;
		position: relative;
		margin-top: 1rem;
	}

	.carousel-track {
		display: flex;
		transition: transform 0.4s ease-in-out;
		width: 100%;
	}

	.carousel-slide {
		min-width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.carousel-dots {
		display: flex;
		justify-content: center;
		margin-top: 12px;
		gap: 10px;
	}

	.carousel-dots .dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
		border: none;
		background-color: #d1d5db;
		cursor: pointer;
	}

	.carousel-dots .dot.active {
		background-color: #3b82f6;
	}

	@media (max-width: 480px) {
		.carousel-slide {
			padding: 0 10px;
		}
	}

	/* Default styles - show desktop, hide mobile */
	.desktop {
		display: block;
	}

	.mobile {
		display: none;
	}

	.desktop-data-removal {
		display: block;
	}

	.mobile-data-removal {
		display: none;
	}

	.mobile-scam-scenarios {
		display: none;
	}

	.desktop-alert-images {
		display: block;
	}

	.mobile-alert-carousel {
		display: none;
	}

	/* Desktop default: 2x2 grid */
	.desktop .protection-cards-2 {
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
	}

	.desktop .protection-card {
		background: #fff;
		border-radius: 12px;
		padding: 16px;
		display: flex;
		align-items: center;
		gap: 10px;
		border: 1px solid #e5e7eb;
		flex: 1 1 calc(50% - 8px);
	}

	/* Mobile carousel */
	@media (max-width: 475px) {
		.desktop {
			display: none !important;
		}

		.mobile {
			display: block !important;
		}

		.mobile .protection-cards-2 {
			overflow: hidden;
			/* height: 200px; Fixed height for carousel */
			position: relative;
			width: 100%;
		}

		.mobile .carousel-track-vertical {
			display: flex;

			transition: transform 0.4s ease-in-out;
			height: 200px; /* Same as container height */
			width: 100%;
		}

		.mobile .carousel-group {
			min-width: 100%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}

		.mobile .protection-card {
			background: #fff;
			border-radius: 12px;
			padding: 16px;
			display: flex;
			align-items: center;
			gap: 10px;
			border: 1px solid #e5e7eb;
			flex: 1;
			width: 100%;
		}

		.mobile .carousel-dots-vertical {
			display: flex;
			justify-content: center;
			margin-top: 10px;
			gap: 6px;
		}

		.mobile .carousel-dots-vertical .dot {
			width: 12px;
			height: 12px;
			border-radius: 50%;
			border: none;
			background: #d1d5db;
			cursor: pointer;
		}

		.mobile .carousel-dots-vertical .dot.active {
			background: #22c55e;
			transform: scale(1.2);
		}

		/* Data removal carousel mobile styles */
		.desktop-data-removal {
			display: none !important;
		}

		.mobile-data-removal {
			display: block !important;
		}

		.mobile-data-removal .data-removal-carousel {
			overflow: hidden;
			/* height: 200px; Fixed height for carousel */
			position: relative;
			width: 100%;
		}

		.mobile-data-removal .carousel-track-vertical {
			display: flex;

			transition: transform 0.4s ease-in-out;
			height: 200px; /* Same as container height */
			width: 100%;
		}

		.mobile-data-removal .carousel-group {
			min-width: 100%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
		}

		.mobile-data-removal .p-b-3-card {
			background: #fff;
			border-radius: 12px;
			padding: 16px;
			display: flex;
			align-items: center;
			gap: 10px;
			border: 1px solid #e5e7eb;
			flex: 1;
			margin-bottom: 1rem; /* Remove bottom margin for carousel */
		}

		.mobile-data-removal .carousel-dots-vertical {
			display: flex;
			justify-content: center;
			margin-top: 10px;
			gap: 6px;
		}

		.mobile-data-removal .carousel-dots-vertical .dot {
			width: 12px;
			height: 12px;
			border-radius: 50%;
			border: none;
			background: #d1d5db;
			cursor: pointer;
		}

		.mobile-data-removal .carousel-dots-vertical .dot.active {
			background: #0ea5e9; /* Sky blue color */
			transform: scale(1.2);
		}

		/* Scam scenarios carousel mobile styles */
		.desktop-scam-scenarios {
			display: none !important;
		}

		.mobile-scam-scenarios {
			display: block !important;
		}

		.mobile-scam-scenarios .scam-scenarios-carousel {
			overflow: hidden;
			height: 200px; /* Fixed height for carousel */
			position: relative;
		}

		.mobile-scam-scenarios .carousel-track-vertical {
			display: flex;
			flex-direction: row;
			transition: transform 0.4s ease-in-out;
			height: 200px; /* Same as container height */
			width: 100%;
		}

		.mobile-scam-scenarios .carousel-group {
			display: flex;
			flex-direction: column;
			gap: 12px;
			height: 200px; /* Fixed height for each slide */
			min-width: 100%;
			flex-shrink: 0; /* Prevent shrinking */
			padding: 0 2rem;
		}

		.mobile-scam-scenarios .cover-card {
			background: #ffffff;
			border-radius: 16px;
			padding: 24px;
			border: 1px solid #e5e7eb;
			transition: all 0.3s ease;
			width: 100%;

			height: 180px;
			display: flex;
			flex-direction: column;
			align-items: center;
			text-align: center;
			gap: 16px;
			flex: 1;
		}

		.mobile-scam-scenarios .protection-card {
			background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
			border: 1px solid #e2e8f0;
		}

		.mobile-scam-scenarios .carousel-dots-vertical {
			display: flex;
			justify-content: center;
			margin-top: 10px;
			gap: 6px;
		}

		.mobile-scam-scenarios .carousel-dots-vertical .dot {
			width: 12px;
			height: 12px;
			border-radius: 50%;
			border: none;
			background: #d1d5db;
			cursor: pointer;
		}

		.mobile-scam-scenarios .carousel-dots-vertical .dot.active {
			background: #0ea5e9; /* Sky blue color */
			transform: scale(1.2);
		}

		/* Alert carousel mobile styles */
		.desktop-alert-images {
			display: none !important;
		}

		.mobile-alert-carousel {
			display: block !important;
		}

		.mobile-alert-carousel .alert-carousel {
			overflow: hidden;
			height: 450px; /* Increased height for carousel */
			position: relative;
		}

		.mobile-alert-carousel .carousel-track-vertical {
			display: flex;
			flex-direction: row;
			transition: transform 0.4s ease-in-out;
			height: 450px; /* Same as container height */
			/* width: 100%; */
		}

		.mobile-alert-carousel .carousel-group {
			display: flex;
			flex-direction: column;
			gap: 12px;
			height: 450px; /* Fixed height for each slide */
			min-width: 100%;
			flex-shrink: 0; /* Prevent shrinking */
		}

		.mobile-alert-carousel .alert-slide {
			display: flex;
			justify-content: center;
			align-items: center;
			height: 100%;
			width: 100%;
		}

		.mobile-alert-carousel .alert-image {
			/* width: 100%; */
			height: auto;
			max-height: 420px; /* Increased max height */
			object-fit: contain;
		}

		.mobile-alert-carousel .right-stack-mobile {
			display: flex;
			flex-direction: column;
			gap: 30px; /* Increased gap between images */
			width: 100%;
			height: 100%;
			justify-content: center;
			align-items: center;
		}

		.mobile-alert-carousel .right-stack-mobile .alert-image {
			width: 100%;
			height: auto;
			max-height: 180px; /* Increased max height for stacked images */
			object-fit: contain;
		}

		.mobile-alert-carousel .carousel-dots-vertical {
			display: flex;
			justify-content: center;
			margin-top: 15px;
			gap: 8px;
		}

		.mobile-alert-carousel .carousel-dots-vertical .dot {
			width: 10px;
			height: 10px;
			border-radius: 50%;
			border: none;
			background: #d1d5db;
			cursor: pointer;
		}

		.mobile-alert-carousel .carousel-dots-vertical .dot.active {
			background: #0ea5e9; /* Sky blue color */
			transform: scale(1.2);
		}

		/* Training Card Styles */
		.training-card {
			background: white;
			border-radius: 12px;
			padding: 20px;
			width: 100%;
			height: 100%;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
		}

		.training-header {
			background: linear-gradient(135deg, #3b82f6, #1d4ed8);
			color: white;
			padding: 20px;
			border-radius: 8px;
			margin-bottom: 20px;
		}

		.training-badge {
			font-size: 12px;
			font-weight: 600;
			letter-spacing: 0.5px;
			margin-bottom: 8px;
			opacity: 0.9;
		}

		.training-title {
			font-size: 18px;
			font-weight: 700;
			margin: 0;
			line-height: 1.3;
		}

		.training-desc {
			font-size: 14px;
			color: #6b7280;
			margin: 8px 0 16px 0;
		}

		/* Email Interface Styles */
		.email-interface {
			background: #f8fafc;
			border: 1px solid #e2e8f0;
			border-radius: 8px;
			overflow: hidden;
		}

		.email-header {
			background: #e2e8f0;
			padding: 12px 16px;
			border-bottom: 1px solid #cbd5e1;
		}

		.email-subject {
			font-weight: 600;
			font-size: 14px;
			color: #1e293b;
			margin-bottom: 4px;
		}

		.email-sender {
			font-size: 12px;
			color: #64748b;
		}

		.email-body {
			padding: 16px;
		}

		.email-body p {
			margin: 0 0 12px 0;
			font-size: 14px;
			color: #374151;
			line-height: 1.5;
		}

		.action-required {
			background: #fef3c7;
			padding: 12px;
			border-radius: 6px;
			margin: 16px 0;
		}

		.action-required h4 {
			font-size: 14px;
			font-weight: 600;
			color: #92400e;
			margin: 0 0 8px 0;
		}

		.action-required ul {
			margin: 0;
			padding-left: 16px;
		}

		.action-required li {
			font-size: 13px;
			color: #92400e;
			margin-bottom: 4px;
		}

		.secure-button {
			background: #3b82f6;
			color: white;
			border: none;
			padding: 12px 24px;
			border-radius: 6px;
			font-weight: 600;
			font-size: 14px;
			margin: 16px 0;
			cursor: pointer;
		}

		.email-footer {
			font-size: 12px;
			color: #6b7280;
			margin-top: 16px;
		}

		.email-actions {
			display: flex;
			gap: 8px;
			padding: 12px 16px;
			background: #f1f5f9;
			border-top: 1px solid #e2e8f0;
		}

		.reply-btn,
		.forward-btn {
			background: none;
			border: 1px solid #cbd5e1;
			padding: 6px 12px;
			border-radius: 4px;
			font-size: 12px;
			color: #64748b;
			cursor: pointer;
		}

		/* Training Section Styles */
		.training-section {
			margin-bottom: 24px;
		}

		.training-section:last-child {
			margin-bottom: 0;
		}

		.training-section .training-badge {
			background: #3b82f6;
			color: white;
			padding: 6px 12px;
			border-radius: 4px;
			font-size: 11px;
			font-weight: 600;
			letter-spacing: 0.5px;
			display: inline-block;
			margin-bottom: 8px;
		}

		/* Phone Mockup Styles */
		.phone-mockup {
			background: #1f2937;
			border-radius: 20px;
			padding: 8px;
			width: 200px;
			margin: 0 auto;
		}

		.phone-screen {
			background: white;
			border-radius: 16px;
			overflow: hidden;
			height: 300px;
		}

		.messages-header {
			background: #3b82f6;
			color: white;
			padding: 12px 16px;
			font-weight: 600;
			font-size: 16px;
		}

		.message-list {
			padding: 12px;
			height: calc(100% - 48px);
			overflow-y: auto;
		}

		.message {
			margin-bottom: 12px;
			padding: 8px 12px;
			border-radius: 8px;
			background: #f3f4f6;
		}

		.scam-message {
			background: #fef2f2;
			border-left: 3px solid #ef4444;
		}

		.sender {
			font-weight: 600;
			font-size: 12px;
			color: #374151;
			margin-bottom: 4px;
		}

		.message-text {
			font-size: 11px;
			color: #6b7280;
			line-height: 1.4;
		}

		/* Call Interface Styles */
		.call-interface {
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			height: 100%;
			padding: 20px;
		}

		.caller-info {
			text-align: center;
			margin-bottom: 30px;
		}

		.caller-name {
			font-size: 18px;
			font-weight: 600;
			color: #374151;
			margin-bottom: 4px;
		}

		.call-status {
			font-size: 14px;
			color: #6b7280;
		}

		.call-buttons {
			display: flex;
			gap: 20px;
		}

		.decline-btn {
			background: #ef4444;
			color: white;
			border: none;
			width: 60px;
			height: 60px;
			border-radius: 50%;
			font-size: 12px;
			font-weight: 600;
			cursor: pointer;
		}

		.accept-btn {
			background: #22c55e;
			color: white;
			border: none;
			width: 60px;
			height: 60px;
			border-radius: 50%;
			font-size: 12px;
			font-weight: 600;
			cursor: pointer;
		}
	}
	#data-removal-btn {
		margin-top: 2rem !important;
	}
	.arrow-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 999px;
	}
	.arrow-btn.clicked img {
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		border-radius: 50%;
	}
</style>
