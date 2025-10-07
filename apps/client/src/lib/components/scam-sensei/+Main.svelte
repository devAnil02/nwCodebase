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
		'Scam Sensei Training',
		'Personal Data Removal',
		'Unscammy Live Companion',
		'Latest Scam Trends & Safety Tips',
		'Free Scam Reporting & Recovery Agent',
	
		
	]	
</script>

<section class="main-section">
	<div class="main-content container">
		<div class="main-top">
			<div class="top-left">
				<button class="p-btn btn">The Problem</button>
				<h2 class="main-title">It Happens Every 6 Minutes in America <img src="/scam-sensei/america.svg" alt=""></h2>
				<h4 class="main-sub">
					Another family loses their savings to a scam they never saw coming.
				</h4>
				<div class="Prob-p">
					<p>
						Right now, a grandmother is handing over bail money to a scammer pretending to be her
						grandchild. A father is downloading "security software" that's quietly emptying his bank
						account.
					</p>

				<div class="border-gradient">
					<p>
						<span class="frustrating-truth">The frustrating truth:</span> Everyone knows scams exist.
						But knowing and recognizing in the moment of pressure are completely different skills.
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
						Scam Sensei sends your family safe, realistic scam simulations through text, email, and
						phone calls. Just like fire drills prepare you for real emergencies, our training builds
						automatic recognition that kicks in when it matters most.
					</p>
				</div>
				<div class="protection-cards-2">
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

<section class="protection-section-2">
	<div class="container">
		<div class=" ">
			<div class="protection-content-1">
				<div class=" 	">
					<button class="p-btn btn">Family Guard</button>
					<h2>How Scam Sensei Trains and Protects</h2>
				</div>
				<div class="p-button">
					<button onclick={() => {
						window.location.href = '#subscription';
					}}  class="btn btn-lg btn-secondary main-btn">
						<span> Get started</span><svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M16.172 10.9999L10.808 5.63592L12.222 4.22192L20 11.9999L12.222 19.7779L10.808 18.3639L16.172 12.9999H4V10.9999H16.172Z"
								fill="white"
							/>
						</svg>
					</button>
				</div>
			</div>
			<div class="protection-cards-grid">
				<ProtectionCard
					title="For Worried Adult Children"
					quote="Finally, I can sleep knowing my parents are prepared, not just warned."
					benefits={[
						"Morning updates on your parent's progress",
						'Vigilant and self aware parents',
						"Family protection dashboard showing everyone's readiness levels"
					]}
					image="/scam-sensei/p-card-1.svg"
				/>

				<ProtectionCard
					title="For Independent Seniors"
					quote="I feel confident and sharp, not scared and helpless."
					benefits={[
						'Gentle daily practice that builds confidence gradually',
						'Private learning - no embarrassment or judgment',
						"Mental exercise that's actually useful for staying safe"
					]}
					image="/scam-sensei/p-card-2.svg"
				/>

				<ProtectionCard
					title="For Parents of Teens"
					quote="My teenager now spots fake investment schemes before sharing their bank info."
					benefits={[
						'Age-appropriate scenarios for teen-targeted scams',
						'Training delivered personalized for channels they actually use',
						'Builds critical thinking without feeling like a lecture'
					]}
					image="/scam-sensei/p-card-3.svg"
				/>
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
				<h2>Your Data Stays Private - Guaranteed</h2>
				<p class="">
					Beyond scam training, Scam Sensei actively protects your family's information.
				</p>
				<h4>We automatically</h4>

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
			<div class="p-bottom-3-right">
				<img src="/images/blur-person.png" alt="person" class="blur-person-2" />
			</div>
			<img src="/images/blur-person.png" alt="person" class="blur-person-1" />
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
					<li><img src="/scam-sensei/list-icon.svg" alt="">
					<span>{feature}</span></li>
					{/each}
				</ul>

			




			</div>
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
	

		<PriceCard_2_mob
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
	
		
	</div>
</section>

<section class="alert-section">
	<div class="container alert-content">
		<div class="step-header">
			<h2>We've Sent You Practical Scam Trainings</h2>
			<p class="step-p">
				Stay ahead of scammers with training messages delivered straight to your email and messenger
				— teaching you how to spot and stop real threats in seconds.
			</p>
		</div>
		<div class="alert-images">
			<img src="/images/alert-1.png" alt="alert-1" class="big-left" />
			<div class="right-stack">
				<img src="/images/alert-2.png" alt="alert-2" />
				<img src="/images/alert-3.png" alt="alert-3" />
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
			<div class="protection-cards">
				<div class="cover-card protection-card">
					<svg
						width="51"
						height="51"
						viewBox="0 0 51 51"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle
							cx="25.5"
							cy="25.5"
							r="25"
							fill="url(#paint0_linear_2015_8003)"
							stroke="white"
						/>
						<path
							d="M26.0013 30.8748C27.1506 30.8748 28.2528 30.4183 29.0654 29.6056C29.8781 28.793 30.3346 27.6908 30.3346 26.5415V17.8748C30.3346 16.7256 29.8781 15.6234 29.0654 14.8107C28.2528 13.9981 27.1506 13.5415 26.0013 13.5415C24.852 13.5415 23.7498 13.9981 22.9372 14.8107C22.1245 15.6234 21.668 16.7256 21.668 17.8748V26.5415C21.668 27.6908 22.1245 28.793 22.9372 29.6056C23.7498 30.4183 24.852 30.8748 26.0013 30.8748ZM23.8346 17.8748C23.8346 17.3002 24.0629 16.7491 24.4692 16.3428C24.8756 15.9364 25.4267 15.7082 26.0013 15.7082C26.5759 15.7082 27.127 15.9364 27.5334 16.3428C27.9397 16.7491 28.168 17.3002 28.168 17.8748V26.5415C28.168 27.1161 27.9397 27.6672 27.5334 28.0736C27.127 28.4799 26.5759 28.7082 26.0013 28.7082C25.4267 28.7082 24.8756 28.4799 24.4692 28.0736C24.0629 27.6672 23.8346 27.1161 23.8346 26.5415V17.8748Z"
							fill="#2766DC"
						/>
						<path
							d="M30.0098 26.5415V17.8748C30.0098 16.8118 29.5872 15.7923 28.8355 15.0406C28.0838 14.2889 27.0644 13.8663 26.0013 13.8663C24.9382 13.8663 23.9188 14.2889 23.1671 15.0406C22.4624 15.7453 22.0472 16.6853 21.998 17.6759L21.9928 17.8748V26.5415C21.9928 27.6046 22.4154 28.624 23.1671 29.3757C23.9188 30.1274 24.9382 30.55 26.0013 30.55V30.8748C24.9238 30.8748 23.8879 30.4733 23.093 29.7534L22.9375 29.6053C22.1248 28.7926 21.668 27.6908 21.668 26.5415V17.8748C21.668 16.7973 22.0696 15.7615 22.7894 14.9666L22.9375 14.811C23.7502 13.9984 24.852 13.5415 26.0013 13.5415C27.1506 13.5415 28.2524 13.9984 29.0651 14.811C29.8778 15.6237 30.3346 16.7256 30.3346 17.8748V26.5415C30.3346 27.6908 29.8778 28.7926 29.0651 29.6053L28.9096 29.7534C28.1147 30.4733 27.0788 30.8748 26.0013 30.8748V30.55C27.0644 30.55 28.0838 30.1274 28.8355 29.3757C29.5872 28.624 30.0098 27.6046 30.0098 26.5415ZM28.168 17.8748C28.168 17.372 27.9931 16.8872 27.6771 16.5016L27.5332 16.3429C27.1269 15.9366 26.5759 15.7082 26.0013 15.7082C25.4267 15.7082 24.8757 15.9366 24.4694 16.3429L24.3255 16.5016C24.0095 16.8872 23.8346 17.372 23.8346 17.8748V26.5415C23.8346 27.1161 24.0631 27.6671 24.4694 28.0734C24.8757 28.4797 25.4267 28.7082 26.0013 28.7082C26.5042 28.7082 26.9889 28.5333 27.3745 28.2173L27.5332 28.0734C27.9395 27.6671 28.168 27.1161 28.168 26.5415V17.8748ZM28.4928 26.5415C28.4928 27.2023 28.2301 27.8357 27.7628 28.303C27.2955 28.7703 26.6621 29.033 26.0013 29.033C25.3405 29.033 24.7071 28.7703 24.2398 28.303C23.7725 27.8357 23.5098 27.2023 23.5098 26.5415V17.8748C23.5098 17.214 23.7725 16.5806 24.2398 16.1134C24.7071 15.6461 25.3405 15.3834 26.0013 15.3834L26.2478 15.395C26.8181 15.4517 27.354 15.7045 27.7628 16.1134C28.2301 16.5806 28.4928 17.214 28.4928 17.8748V26.5415Z"
							fill="#C9F4FE"
						/>
						<path
							d="M33.5846 26.5418C33.5846 26.2545 33.4705 25.979 33.2673 25.7758C33.0642 25.5726 32.7886 25.4585 32.5013 25.4585C32.214 25.4585 31.9384 25.5726 31.7353 25.7758C31.5321 25.979 31.418 26.2545 31.418 26.5418C31.418 27.9784 30.8473 29.3562 29.8315 30.372C28.8156 31.3878 27.4379 31.9585 26.0013 31.9585C24.5647 31.9585 23.187 31.3878 22.1711 30.372C21.1553 29.3562 20.5846 27.9784 20.5846 26.5418C20.5846 26.2545 20.4705 25.979 20.2673 25.7758C20.0642 25.5726 19.7886 25.4585 19.5013 25.4585C19.214 25.4585 18.9384 25.5726 18.7353 25.7758C18.5321 25.979 18.418 26.2545 18.418 26.5418C18.4201 28.3638 19.0782 30.1242 20.2717 31.5008C21.4653 32.8774 23.1147 33.7782 24.918 34.0385V36.2918H24.3763C24.089 36.2918 23.8134 36.406 23.6103 36.6091C23.4071 36.8123 23.293 37.0878 23.293 37.3752C23.293 37.6625 23.4071 37.938 23.6103 38.1412C23.8134 38.3444 24.089 38.4585 24.3763 38.4585H27.6263C27.9136 38.4585 28.1892 38.3444 28.3923 38.1412C28.5955 37.938 28.7096 37.6625 28.7096 37.3752C28.7096 37.0878 28.5955 36.8123 28.3923 36.6091C28.1892 36.406 27.9136 36.2918 27.6263 36.2918H27.0846V34.0385C28.8879 33.7782 30.5373 32.8774 31.7309 31.5008C32.9244 30.1242 33.5825 28.3638 33.5846 26.5418Z"
							fill="#2766DC"
						/>
						<path
							d="M27.6263 38.1337V38.4585H24.3763V38.1337H27.6263ZM28.3848 37.3752C28.3848 37.174 28.3049 36.981 28.1627 36.8388C28.0205 36.6966 27.8274 36.6166 27.6263 36.6166H26.7598V33.757L27.0381 33.7168C28.7641 33.4677 30.3432 32.6054 31.4857 31.2878C32.5566 30.0525 33.1774 28.4945 33.2524 26.8677L33.2598 26.5418C33.2598 26.3407 33.1799 26.1477 33.0377 26.0055C32.8955 25.8632 32.7024 25.7833 32.5013 25.7833C32.3002 25.7833 32.1071 25.8632 31.9649 26.0055C31.8581 26.1122 31.7866 26.2478 31.7576 26.3937L31.7428 26.5418C31.7428 28.0646 31.1385 29.5254 30.0617 30.6022C28.9849 31.679 27.5241 32.2833 26.0013 32.2833C24.4785 32.2833 23.0177 31.679 21.9409 30.6022C20.9314 29.5927 20.3366 28.2456 20.2662 26.8264L20.2598 26.5418C20.2598 26.3407 20.1799 26.1477 20.0377 26.0055C19.8955 25.8632 19.7024 25.7833 19.5013 25.7833C19.3002 25.7833 19.1071 25.8632 18.9649 26.0055C18.8581 26.1122 18.7866 26.2478 18.7576 26.3937L18.7428 26.5418C18.7449 28.2855 19.3747 29.9703 20.5169 31.2878C21.6594 32.6054 23.2385 33.4677 24.9645 33.7168L25.2428 33.757V36.6166H24.3763C24.1752 36.6166 23.9821 36.6966 23.8399 36.8388C23.6977 36.981 23.6178 37.174 23.6178 37.3752C23.6178 37.5763 23.6977 37.7693 23.8399 37.9115C23.9821 38.0538 24.1752 38.1337 24.3763 38.1337V38.4585C24.1249 38.4585 23.8825 38.371 23.6897 38.2131L23.6104 38.1411C23.4072 37.9379 23.293 37.6625 23.293 37.3752C23.293 37.1237 23.3804 36.8813 23.5384 36.6886L23.6104 36.6092C23.8135 36.406 24.089 36.2918 24.3763 36.2918H24.918V34.0384C23.2274 33.7944 21.6723 32.9874 20.5011 31.7533L20.2715 31.5004C19.0781 30.1239 18.4201 28.3637 18.418 26.5418C18.418 26.2904 18.5054 26.048 18.6634 25.8552L18.7354 25.7759C18.9385 25.5727 19.214 25.4585 19.5013 25.4585C19.7886 25.4585 20.0641 25.5727 20.2673 25.7759C20.4704 25.979 20.5846 26.2545 20.5846 26.5418C20.5846 27.9784 21.1557 29.3558 22.1715 30.3716C23.1874 31.3874 24.5647 31.9585 26.0013 31.9585C27.3481 31.9585 28.6428 31.4564 29.6364 30.5567L29.8311 30.3716C30.8469 29.3558 31.418 27.9784 31.418 26.5418C31.418 26.2904 31.5054 26.048 31.6634 25.8552L31.7354 25.7759C31.9385 25.5727 32.214 25.4585 32.5013 25.4585C32.7886 25.4585 33.0641 25.5727 33.2673 25.7759C33.4704 25.979 33.5846 26.2545 33.5846 26.5418C33.5825 28.3637 32.9245 30.1239 31.7311 31.5004L31.5015 31.7533C30.3303 32.9874 28.7752 33.7944 27.0846 34.0384V36.2918H27.6263C27.9136 36.2918 28.1891 36.406 28.3923 36.6092C28.5954 36.8124 28.7096 37.0878 28.7096 37.3752C28.7096 37.6625 28.5954 37.9379 28.3923 38.1411L28.3129 38.2131C28.1201 38.371 27.8777 38.4585 27.6263 38.4585V38.1337C27.8274 38.1337 28.0205 38.0538 28.1627 37.9115C28.3049 37.7693 28.3848 37.5763 28.3848 37.3752Z"
							fill="#C9F4FE"
						/>
						<defs>
							<linearGradient
								id="paint0_linear_2015_8003"
								x1="25.5"
								y1="1"
								x2="25.5"
								y2="50"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" />
							</linearGradient>
						</defs>
					</svg>

					<div class="card-content">
						<h4>Deepfake child voice scam</h4>
						<p>Fake voices, emotional</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<svg
						width="51"
						height="51"
						viewBox="0 0 51 51"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle
							cx="25.5"
							cy="25.5"
							r="25"
							fill="url(#paint0_linear_2015_8017)"
							stroke="white"
						/>
						<path
							d="M30.3462 35.0966C29.613 35.0912 28.8829 34.9991 28.1712 34.8224C25.7136 34.2294 23.1828 32.7252 21.0462 30.5868C18.9097 28.4483 17.4036 25.9171 16.8106 23.4618C16.1862 20.879 16.6315 18.6693 18.0631 17.2377L18.4719 16.829C18.8427 16.4588 19.3453 16.251 19.8692 16.251C20.3931 16.251 20.8957 16.4588 21.2665 16.829L23.6154 19.1774C23.9858 19.5481 24.1938 20.0507 24.1938 20.5747C24.1938 21.0988 23.9858 21.6013 23.6154 21.9721L22.2279 23.3591C22.8931 24.5263 23.7978 25.6944 24.867 26.7636C25.9362 27.8329 27.1053 28.738 28.272 29.4032L29.659 28.0157C29.8425 27.8321 30.0604 27.6865 30.3001 27.5872C30.5399 27.4879 30.7969 27.4367 31.0564 27.4367C31.3159 27.4367 31.5729 27.4879 31.8126 27.5872C32.0524 27.6865 32.2703 27.8321 32.4537 28.0157L34.8022 30.3641C35.1726 30.7347 35.3807 31.2372 35.3807 31.7612C35.3807 32.2852 35.1726 32.7877 34.8022 33.1583L34.3929 33.5671C33.3837 34.5782 31.9869 35.0966 30.3462 35.0966ZM19.8692 17.6563C19.7944 17.6559 19.7202 17.6705 19.651 17.6992C19.5819 17.7278 19.5192 17.77 19.4665 17.8232L19.0573 18.2319C17.9853 19.304 17.6722 21.0444 18.1756 23.1299C18.7086 25.3391 20.0806 27.6346 22.0386 29.5921C23.9965 31.5496 26.2915 32.9202 28.5012 33.455C30.5872 33.9585 32.3267 33.6454 33.3987 32.5733L33.8075 32.1646C33.9143 32.0577 33.9743 31.9128 33.9743 31.7617C33.9743 31.6106 33.9143 31.4657 33.8075 31.3588L31.4595 29.0104C31.3526 28.9036 31.2077 28.8436 31.0566 28.8436C30.9055 28.8436 30.7606 28.9036 30.6537 29.0104L28.8954 30.7686C28.7899 30.8742 28.6536 30.9435 28.5061 30.9664C28.3586 30.9893 28.2077 30.9647 28.0751 30.8961C26.6337 30.1508 25.1806 29.0657 23.8728 27.7579C22.565 26.45 21.4822 24.9979 20.735 23.5565C20.6664 23.4239 20.6417 23.273 20.6645 23.1256C20.6874 22.9781 20.7565 22.8417 20.862 22.7361L22.6208 20.9779C22.7276 20.871 22.7875 20.7261 22.7875 20.575C22.7875 20.4239 22.7276 20.279 22.6208 20.1721L20.2723 17.8232C20.2195 17.7701 20.1567 17.728 20.0875 17.6993C20.0183 17.6707 19.9441 17.656 19.8692 17.6563Z"
							fill="#2766DC"
						/>
						<path
							d="M31.0977 26.6435C30.9112 26.6435 30.7323 26.5695 30.6005 26.4376C30.4686 26.3057 30.3945 26.1269 30.3945 25.9404C30.3932 24.7069 29.9026 23.5243 29.0304 22.652C28.1582 21.7798 26.9757 21.2891 25.7422 21.2876C25.5557 21.2876 25.3769 21.2135 25.245 21.0817C25.1131 20.9498 25.0391 20.771 25.0391 20.5845C25.0391 20.398 25.1131 20.2191 25.245 20.0873C25.3769 19.9554 25.5557 19.8813 25.7422 19.8813C29.083 19.8813 31.8008 22.6001 31.8008 25.9404C31.8008 26.1269 31.7267 26.3057 31.5948 26.4376C31.463 26.5695 31.2841 26.6435 31.0977 26.6435Z"
							fill="#2766DC"
						/>
						<path
							d="M34.0695 26.6437C33.883 26.6437 33.7042 26.5697 33.5723 26.4378C33.4405 26.3059 33.3664 26.1271 33.3664 25.9406C33.3664 21.7364 29.9445 18.3159 25.7422 18.3159C25.5557 18.3159 25.3769 18.2418 25.245 18.11C25.1131 17.9781 25.0391 17.7993 25.0391 17.6128C25.0391 17.4263 25.1131 17.2475 25.245 17.1156C25.3769 16.9837 25.5557 16.9097 25.7422 16.9097C30.7217 16.9097 34.7727 20.9611 34.7727 25.9406C34.7727 26.1271 34.6986 26.3059 34.5667 26.4378C34.4349 26.5697 34.256 26.6437 34.0695 26.6437Z"
							fill="#2766DC"
						/>
						<defs>
							<linearGradient
								id="paint0_linear_2015_8017"
								x1="25.5"
								y1="1"
								x2="25.5"
								y2="50"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" />
							</linearGradient>
						</defs>
					</svg>

					<div class="card-content">
						<h4>IRS/FBI calls</h4>
						<p>Threats from fake authorities</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<svg
						width="51"
						height="51"
						viewBox="0 0 51 51"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle
							cx="25.5"
							cy="25.5"
							r="25"
							fill="url(#paint0_linear_2015_8029)"
							stroke="white"
						/>
						<path
							d="M34.2191 23.7086C34.2278 23.8161 34.2322 23.9279 34.2322 24.0442C34.2322 27.6067 31.7366 29.0729 30.8272 29.2061C30.0153 29.3411 29.1954 29.4231 28.3728 29.4517C26.7003 29.4517 26.2147 30.6573 26.0722 31.3754C25.9297 32.0936 25.5903 34.4373 25.4834 35.1873H23.2334L23.4078 34.0623C23.4902 33.8455 23.5426 33.6184 23.5634 33.3873C23.7322 32.1873 24.1728 29.1611 24.3134 28.4373C24.8272 28.4373 25.7909 28.3904 26.8991 28.3417H26.9159C29.7284 28.2179 32.8259 26.9017 34.2284 23.7179M33.7184 20.8061C33.2347 25.6248 29.4059 27.0048 26.8597 27.1248C25.7084 27.1754 24.6922 27.2204 24.2347 27.2204C23.7772 27.2204 23.2972 27.3292 23.1303 28.1579C22.9634 28.9867 22.3522 33.2711 22.3522 33.2711C22.3448 33.4331 22.3067 33.5921 22.2397 33.7398L21.9303 35.7236C21.8347 36.3442 22.1403 36.4098 22.2772 36.4098C22.2978 36.4117 22.3185 36.4117 22.3391 36.4098H26.0159C26.6441 36.4098 26.6572 35.5923 26.6572 35.5923C26.6572 35.5923 27.1072 32.4554 27.2703 31.6248C27.4334 30.7942 27.9116 30.6873 28.3747 30.6873C29.2546 30.6613 30.1316 30.5748 30.9997 30.4286C32.3909 30.2242 35.4453 28.3417 35.4453 24.0536C35.4453 22.3304 34.6522 21.3554 33.7034 20.8042L33.7184 20.8061Z"
							fill="#2766DC"
						/>
						<path
							d="M27.6883 16.6252C28.9745 16.6252 30.1258 16.8408 30.9508 17.2327C32.0308 17.7502 32.5333 18.5545 32.5333 19.7677C32.5333 25.2239 28.1439 25.8408 26.7977 25.9008H26.7883C25.6952 25.9495 24.662 25.9945 24.227 25.9945C22.5545 26.0002 22.0633 27.1983 21.9264 27.9183C21.7783 28.6683 21.302 31.957 21.1764 32.8664H18.9264C19.1758 31.2652 19.7008 27.9108 19.6989 27.9127L21.4633 16.6795H26.6495H26.7189C27.0409 16.6449 27.3644 16.6267 27.6883 16.6252ZM27.6883 15.4064C27.3126 15.4043 26.937 15.4224 26.5633 15.4608H21.3714C20.4095 15.4608 20.3289 16.0533 20.3289 16.0533L18.5008 27.7233C18.5008 27.7233 17.7377 32.6114 17.6139 33.4027C17.5183 34.0233 17.8239 34.0889 17.9608 34.0889C17.9814 34.0908 18.0021 34.0908 18.0227 34.0889H21.7052C22.3333 34.0889 22.3464 33.2714 22.3464 33.2714C22.3464 33.2714 22.9595 28.9889 23.1245 28.1583C23.2895 27.3277 23.7658 27.2208 24.2289 27.2208C24.692 27.2208 25.7102 27.1758 26.8539 27.1252C29.5727 27.0052 33.7539 25.4508 33.7539 19.7752C33.7595 15.8902 29.7152 15.4064 27.6883 15.4064Z"
							fill="#2766DC"
						/>
						<path
							d="M27.6883 16.6252C28.9745 16.6252 30.1258 16.8408 30.9508 17.2327C32.0308 17.7502 32.5333 18.5545 32.5333 19.7677C32.5333 25.2239 28.1439 25.8408 26.7977 25.9008H26.7883C25.6952 25.9495 24.662 25.9945 24.227 25.9945C22.5545 26.0002 22.0633 27.1983 21.9264 27.9183C21.7783 28.6683 21.302 31.957 21.1764 32.8664H18.9264C19.1758 31.2652 19.7008 27.9108 19.6989 27.9127L21.4633 16.6795H26.6495H26.7189C27.0409 16.6449 27.3644 16.6267 27.6883 16.6252ZM27.6883 15.4064C27.3126 15.4043 26.937 15.4224 26.5633 15.4608H21.3714C20.4095 15.4608 20.3289 16.0533 20.3289 16.0533L18.5008 27.7233C18.5008 27.7233 17.7377 32.6114 17.6139 33.4027C17.5183 34.0233 17.8239 34.0889 17.9608 34.0889C17.9814 34.0908 18.0021 34.0908 18.0227 34.0889H21.7052C22.3333 34.0889 22.3464 33.2714 22.3464 33.2714C22.3464 33.2714 22.9595 28.9889 23.1245 28.1583C23.2895 27.3277 23.7658 27.2208 24.2289 27.2208C24.692 27.2208 25.7102 27.1758 26.8539 27.1252C29.5727 27.0052 33.7539 25.4508 33.7539 19.7752C33.7595 15.8902 29.7152 15.4064 27.6883 15.4064Z"
							fill="#2766DC"
						/>
						<defs>
							<linearGradient
								id="paint0_linear_2015_8029"
								x1="25.5"
								y1="1"
								x2="25.5"
								y2="50"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" />
							</linearGradient>
						</defs>
					</svg>

					<div class="card-content">
						<h4>PayPal/phishing links</h4>
						<p>Click traps steal data</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<svg
						width="51"
						height="51"
						viewBox="0 0 51 51"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle
							cx="25.5"
							cy="25.5"
							r="25"
							fill="url(#paint0_linear_2015_8040)"
							stroke="white"
						/>
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M28.5086 17.2751C27.3608 17.9436 25.2465 19.1978 23.6715 20.2649C22.5863 21.0003 21.7556 21.6861 21.5258 22.059C20.9494 22.9947 19.3574 26.3781 19.2329 27.9548C19.1724 28.7206 19.4622 29.2083 19.8394 29.4086C20.2998 29.653 20.7132 29.7159 21.1053 29.6441C21.3836 29.5932 21.66 29.4698 21.9379 29.2558C22.1933 29.7104 22.5411 30.1062 22.9558 30.4178H16.9846C16.5723 30.4178 16.2383 30.7519 16.2383 31.164V34.8954C16.2383 35.4892 16.4742 36.0585 16.894 36.4785C17.3138 36.8984 17.8834 37.1342 18.4771 37.1342C21.5992 37.1342 28.7878 37.1342 31.9099 37.1342C32.5037 37.1342 33.0732 36.8984 33.493 36.4785C33.9128 36.0585 34.1487 35.4892 34.1487 34.8954V31.164C34.1487 30.7519 33.8147 30.4178 33.4024 30.4178H27.4316C28.338 29.7367 28.9248 28.6527 28.9248 27.4327C28.9248 26.8096 28.7718 26.2219 28.5014 25.7054C28.6456 25.6827 28.7919 25.6554 28.94 25.6205C30.0163 25.3665 31.0058 24.5042 31.7776 23.523C32.3213 22.8317 32.7594 22.0927 33.0569 21.538C33.3157 21.636 33.6179 21.5848 33.8315 21.3845L35.4053 19.9098C35.5558 19.7688 35.6412 19.5716 35.6412 19.3653C35.6412 19.159 35.5558 18.9618 35.4053 18.8208L31.2723 14.9479C30.9852 14.6788 30.5387 14.6788 30.2516 14.9479L28.678 16.4224C28.5274 16.5636 28.4419 16.7608 28.4419 16.9671C28.4419 17.0745 28.4652 17.1793 28.5086 17.2751ZM20.7159 31.9103H17.7308C17.7308 31.9103 17.7308 34.8953 17.7308 34.8954C17.7308 35.0933 17.8094 35.2832 17.9494 35.4231C18.0893 35.563 18.2792 35.6416 18.4771 35.6416H31.9099C32.1078 35.6416 32.2977 35.563 32.4376 35.4231C32.5776 35.2832 32.6563 35.0933 32.6563 34.8954V31.9103H29.6711V32.2769C29.6711 32.7734 29.4739 33.2496 29.1227 33.6007C28.7717 33.9519 28.2954 34.1491 27.7989 34.1491C26.3912 34.1491 23.9958 34.1491 22.5881 34.1491C22.0916 34.1491 21.6154 33.9519 21.2643 33.6007C20.9131 33.2496 20.7159 32.7734 20.7159 32.2769V31.9103ZM22.2084 31.9103H28.1786V32.2769C28.1786 32.3776 28.1385 32.4741 28.0674 32.5454C27.9961 32.6165 27.8996 32.6566 27.7989 32.6566H22.5881C22.4874 32.6566 22.3909 32.6165 22.3196 32.5454C22.2485 32.4741 22.2084 32.3776 22.2084 32.2769V31.9103ZM26.9283 26.0183C26.8194 26.083 26.7197 26.1714 26.6324 26.2959C26.0172 27.1733 25.2299 27.6564 24.6847 27.8523C24.3365 27.9773 24.048 27.9924 23.8751 27.9653C23.6029 27.9229 23.377 27.8344 23.1933 27.7126C23.1347 27.8042 23.0774 27.8921 23.0211 27.9766C23.2642 28.9499 24.1454 29.6715 25.1935 29.6715C26.4291 29.6715 27.4323 28.6683 27.4323 27.4327C27.4323 26.8965 27.2432 26.4041 26.9283 26.0183ZM29.5946 18.3705C28.5943 18.9485 26.2253 20.3375 24.5088 21.5006C23.6648 22.0725 22.9751 22.5519 22.7965 22.8421C22.3414 23.5807 21.1696 26.0047 20.8088 27.5523C20.7594 27.7651 20.7159 28.148 20.8364 28.176C21.0601 28.2281 21.2324 27.9079 21.4749 27.5914C21.864 27.0833 22.302 26.3502 22.8651 25.3911C22.8929 25.3395 23.6937 23.9765 24.1373 23.2424C24.3349 22.9157 24.7083 22.6101 25.1591 22.3748C25.6891 22.0981 26.3222 21.9037 26.7014 21.8086C27.1008 21.7083 27.5066 21.9512 27.6069 22.3506C27.7072 22.7502 27.4644 23.1559 27.0648 23.2562C26.7666 23.331 26.2671 23.48 25.8499 23.6978C25.669 23.7924 25.494 23.8834 25.4147 24.0145C24.9843 24.7264 24.2416 25.9925 24.2254 26.0188C24.138 26.1607 24.0775 26.2952 24.0569 26.4197C24.0542 26.4362 24.0533 26.4591 24.0531 26.4779L24.056 26.4786C24.1839 26.4231 24.9743 26.0611 25.4104 25.4391C25.8582 24.8004 26.4214 24.5366 27.0739 24.4028C27.536 24.308 28.0549 24.2959 28.5974 24.1678C29.3742 23.9846 30.0474 23.3085 30.6044 22.6003C31.1974 21.8461 31.6488 21.0283 31.8997 20.5305L29.5946 18.3705ZM33.3214 19.8172L33.8036 19.3653L30.762 16.515L30.2797 16.9671L33.3075 19.8043C33.3121 19.8086 33.3168 19.8129 33.3214 19.8172Z"
							fill="#2766DC"
						/>
						<path
							d="M30.252 14.9483C30.5391 14.6793 30.9854 14.6793 31.2725 14.9483L35.4053 18.8214C35.5556 18.9623 35.6416 19.1591 35.6416 19.3653C35.6416 19.5717 35.5557 19.7693 35.4053 19.9103L33.8311 21.3849C33.6174 21.5848 33.3153 21.6361 33.0566 21.5382C32.7591 22.0929 32.321 22.8323 31.7773 23.5235C31.0057 24.5044 30.0163 25.3661 28.9404 25.6202C28.7923 25.6551 28.6452 25.6824 28.501 25.7052C28.7714 26.2217 28.9248 26.8096 28.9248 27.4327C28.9248 28.6528 28.3381 29.7369 27.4316 30.4181H33.4023C33.8146 30.4181 34.1484 30.752 34.1484 31.1642V34.8956C34.1484 35.4893 33.9129 36.0586 33.4932 36.4786C33.0734 36.8984 32.5038 37.1338 31.9102 37.1339H18.4775C17.8838 37.1339 17.3134 36.8984 16.8936 36.4786C16.4739 36.0587 16.2383 35.4892 16.2383 34.8956V31.1642C16.2383 30.7521 16.5722 30.4182 16.9844 30.4181H22.9561C22.5414 30.1064 22.1929 29.7105 21.9375 29.256C21.6597 29.4698 21.3837 29.5938 21.1055 29.6446C20.7135 29.7164 20.3002 29.6527 19.8398 29.4083C19.4627 29.2081 19.172 28.7208 19.2324 27.9552C19.3569 26.3785 20.949 22.9943 21.5254 22.0587C21.7553 21.6858 22.5868 21.0001 23.6719 20.2647C25.2469 19.1977 27.3612 17.9439 28.5088 17.2755C28.4654 17.1797 28.4424 17.0744 28.4424 16.9669C28.4425 16.7608 28.5274 16.564 28.6777 16.423L30.252 14.9483ZM31.1357 15.0939C30.9519 14.9216 30.6789 14.9004 30.4727 15.0294L30.3887 15.0939L28.8145 16.5685C28.7043 16.6717 28.6417 16.816 28.6416 16.9669C28.6416 17.0452 28.6587 17.1222 28.6904 17.1925L28.7656 17.3575L28.6094 17.4483C27.6054 18.0331 25.8649 19.0638 24.3945 20.0245L23.7832 20.4308C23.2447 20.7957 22.7717 21.1468 22.4062 21.4513C22.1271 21.6838 21.9208 21.8808 21.7949 22.0304L21.6963 22.1642C21.4158 22.6195 20.8782 23.6885 20.3945 24.8439C19.969 25.8602 19.5968 26.9159 19.4707 27.6681L19.4326 27.9708C19.3766 28.6804 19.6453 29.0785 19.9336 29.2315L20.0908 29.3087C20.4515 29.4693 20.7704 29.5021 21.0693 29.4474L21.2529 29.4015C21.4369 29.343 21.6238 29.2452 21.8154 29.0978L21.999 28.9562L22.1123 29.1583C22.354 29.5884 22.6836 29.9629 23.0762 30.2579L23.5547 30.6183H16.9844C16.6826 30.6184 16.4385 30.8626 16.4385 31.1642V34.8956C16.4385 35.4361 16.653 35.9545 17.0352 36.337L17.1846 36.4728C17.5474 36.7701 18.0044 36.9347 18.4775 36.9347H31.9102C32.4508 36.9346 32.9693 36.7193 33.3516 36.337L33.4873 36.1876C33.7845 35.8248 33.9482 35.3686 33.9482 34.8956V31.1642C33.9482 30.8625 33.7042 30.6183 33.4023 30.6183H26.832L27.3115 30.2579C28.1699 29.6129 28.7246 28.5871 28.7246 27.4327C28.7246 26.8427 28.58 26.2865 28.3242 25.798L28.1953 25.5519L28.4707 25.5079C28.6111 25.4858 28.7526 25.4594 28.8945 25.4259L29.083 25.3741C30.0232 25.084 30.9062 24.307 31.6201 23.3995L31.8154 23.1427C32.2599 22.5409 32.6233 21.9237 32.8809 21.4435L32.9639 21.2892L33.1279 21.3507C33.3176 21.4225 33.5381 21.3847 33.6943 21.2384L35.2686 19.7638L35.3418 19.6798C35.406 19.5885 35.4414 19.4788 35.4414 19.3653C35.4414 19.2521 35.4057 19.143 35.3418 19.0519L35.2686 18.9669L31.1357 15.0939ZM20.916 32.2774C20.9161 32.7206 21.0919 33.1457 21.4053 33.4591L21.5283 33.5704C21.8258 33.8143 22.1999 33.9493 22.5879 33.9493H27.7988C28.2423 33.9493 28.6679 33.7728 28.9814 33.4591L29.0928 33.337C29.3365 33.0396 29.4706 32.6653 29.4707 32.2774V31.7101H32.8564V34.8956C32.8564 35.1152 32.7797 35.3268 32.6416 35.4952L32.5791 35.5646C32.4018 35.7419 32.161 35.8418 31.9102 35.8419H18.4775C18.2266 35.8419 17.985 35.742 17.8076 35.5646C17.6527 35.4095 17.5567 35.2055 17.5352 34.9894L17.5303 34.8956V31.7101H20.916V32.2774ZM17.7305 34.8956C17.7305 35.0934 17.8093 35.2831 17.9492 35.423C18.0891 35.5628 18.2796 35.6417 18.4775 35.6417H31.9102C32.108 35.6416 32.2977 35.5628 32.4375 35.423C32.5775 35.2831 32.6562 35.0935 32.6562 34.8956V31.9103H29.6709V32.2774C29.6708 32.7737 29.474 33.2498 29.123 33.6007C28.772 33.9519 28.2953 34.1495 27.7988 34.1495H22.5879C22.0915 34.1495 21.6156 33.9518 21.2646 33.6007C20.9135 33.2497 20.7159 32.7738 20.7158 32.2774V31.9103H17.7305V34.8956ZM28.3789 32.2774C28.3788 32.3928 28.3442 32.5044 28.2812 32.5987L28.209 32.6866C28.1004 32.7949 27.9527 32.8565 27.7988 32.8565H22.5879C22.4341 32.8565 22.2872 32.7949 22.1787 32.6866C22.0706 32.5782 22.0089 32.4311 22.0088 32.2774V31.7101H28.3789V32.2774ZM22.208 31.9103V32.2774C22.2081 32.3778 22.2486 32.4739 22.3193 32.545C22.3906 32.6161 22.4873 32.6563 22.5879 32.6564H27.7988C27.8995 32.6564 27.9961 32.6161 28.0674 32.545C28.1382 32.4739 28.1786 32.3778 28.1787 32.2774V31.9103H22.208ZM27.083 25.8917C27.4258 26.3118 27.6318 26.8486 27.6318 27.4327C27.6318 28.7788 26.5395 29.8712 25.1934 29.8712C24.0515 29.8711 23.092 29.0855 22.8271 28.0255L22.8057 27.9396L22.8545 27.8663C22.91 27.7829 22.9664 27.6952 23.0244 27.6046L23.1348 27.4337L23.3037 27.546C23.4217 27.6242 23.5625 27.6882 23.7295 27.7315L23.9062 27.7677L24.0283 27.7765C24.1716 27.7774 24.3753 27.751 24.6172 27.6642L24.8184 27.5821C25.3117 27.3602 25.9527 26.9168 26.4688 26.1808L26.5498 26.0772C26.6336 25.981 26.7266 25.9059 26.8262 25.8468L26.9746 25.7589L27.083 25.8917ZM26.9287 26.0187C26.8199 26.0833 26.72 26.1716 26.6328 26.296C26.0176 27.1734 25.2298 27.6567 24.6846 27.8526C24.3365 27.9776 24.0478 27.993 23.875 27.9659C23.6029 27.9235 23.3771 27.8347 23.1934 27.713C23.1349 27.8044 23.0777 27.8922 23.0215 27.9767C23.2645 28.9499 24.1453 29.6719 25.1934 29.672C26.429 29.672 27.4326 28.6684 27.4326 27.4327C27.4326 26.8967 27.2434 26.4044 26.9287 26.0187ZM32.1455 20.4874L32.0781 20.6202C31.856 21.0609 31.4777 21.7527 30.9814 22.4337L30.7617 22.7237C30.2382 23.3893 29.581 24.0707 28.8008 24.3185L28.6436 24.3624C28.3606 24.4292 28.0851 24.4652 27.8291 24.4962C27.6994 24.5119 27.5758 24.5261 27.457 24.5421L27.1143 24.5987C26.5734 24.7096 26.1137 24.9093 25.7324 25.3497L25.5742 25.5538C25.1034 26.2254 24.2658 26.6058 24.1357 26.6622L24.0732 26.6896L24.0078 26.673L24.0049 26.672L23.8516 26.6339L23.8535 26.4757C23.8537 26.4557 23.8541 26.4201 23.8594 26.3878L23.8887 26.2667C23.9254 26.1468 23.9845 26.028 24.0547 25.9142L24.0645 25.8985C24.0708 25.8877 24.0795 25.8719 24.0908 25.8526C24.1135 25.8141 24.1462 25.7602 24.1855 25.6935C24.2642 25.5599 24.3714 25.3765 24.4922 25.172C24.7336 24.7632 25.0274 24.2681 25.2432 23.9112L25.2949 23.8399C25.3507 23.773 25.4184 23.7193 25.4834 23.6759C25.5702 23.618 25.6691 23.5665 25.7568 23.5206L25.9248 23.4386C26.3208 23.2552 26.7496 23.1294 27.0156 23.0626L27.1201 23.0245C27.3163 22.9302 27.4382 22.7264 27.4287 22.5089L27.4131 22.3995C27.3489 22.1438 27.1131 21.9752 26.8594 21.9864L26.75 22.003C26.4246 22.0847 25.9122 22.24 25.4473 22.4562L25.252 22.5519C24.8732 22.7496 24.5665 22.992 24.3809 23.2394L24.3086 23.3458C24.0873 23.7119 23.7766 24.236 23.5176 24.6749C23.3882 24.8941 23.2713 25.0921 23.1855 25.2384C23.1427 25.3114 23.1073 25.3718 23.082 25.4151C23.0695 25.4367 23.06 25.4543 23.0527 25.4669L23.041 25.4864L23.0381 25.4923C22.5469 26.3288 22.1446 27.004 21.7852 27.5079L21.6338 27.713C21.5751 27.7896 21.5217 27.8649 21.4658 27.9415C21.4119 28.0154 21.3558 28.0907 21.2979 28.1554C21.2057 28.2582 21.0633 28.3871 20.875 28.3819L20.791 28.3712C20.648 28.338 20.5986 28.2096 20.582 28.1505C20.5623 28.0801 20.5575 28.0008 20.5586 27.9308C20.5609 27.787 20.5873 27.6229 20.6143 27.5069L20.6924 27.2003C20.8961 26.4645 21.2372 25.5957 21.584 24.8126C21.9804 23.9174 22.3916 23.1178 22.626 22.7374L22.6768 22.6651C22.7328 22.592 22.8052 22.5175 22.8857 22.4435C22.9952 22.3428 23.1296 22.233 23.2822 22.1173C23.5873 21.886 23.9752 21.6206 24.3965 21.3351L25.0693 20.8888C26.6917 19.8324 28.6187 18.7032 29.4941 18.1974L29.623 18.1231L32.1455 20.4874ZM29.5947 18.3702C28.5944 18.9482 26.2253 20.338 24.5088 21.5011C23.6653 22.0727 22.9758 22.5517 22.7969 22.8419C22.3418 23.5805 21.1693 26.0052 20.8086 27.5528C20.7592 27.7657 20.7165 28.148 20.8369 28.1759C21.0603 28.2275 21.2324 27.908 21.4746 27.5919C21.8636 27.0838 22.3021 26.3498 22.8652 25.3907C22.8966 25.3331 23.6951 23.9747 24.1377 23.2423C24.3353 22.9157 24.7085 22.6104 25.1592 22.3751C25.6891 22.0984 26.322 21.9038 26.7012 21.8087C27.1006 21.7084 27.5071 21.9513 27.6074 22.3507C27.7077 22.7502 27.464 23.1557 27.0645 23.256C26.7662 23.3308 26.2666 23.4806 25.8496 23.6983C25.6689 23.7928 25.4943 23.8838 25.415 24.0147C24.9859 24.7246 24.246 25.985 24.2256 26.0187C24.1382 26.1605 24.0772 26.2955 24.0566 26.42C24.054 26.4364 24.0529 26.459 24.0527 26.4776L24.0557 26.4786C24.1835 26.4231 24.974 26.0614 25.4102 25.4396C25.8579 24.8009 26.4217 24.5362 27.0742 24.4024C27.5362 24.3078 28.0553 24.2961 28.5977 24.1681C29.3743 23.9848 30.0476 23.3087 30.6045 22.6007C31.1975 21.8465 31.6485 21.0281 31.8994 20.5304L29.5947 18.3702ZM34.0957 19.3653L33.458 19.963L33.3223 20.0899L33.1855 19.964C33.1833 19.9619 33.1809 19.9601 33.1787 19.9581L33.1709 19.9503L30.1426 17.1134L29.9873 16.9669L30.7617 16.2413L34.0957 19.3653ZM30.2793 16.9669L33.3076 19.8048C33.3122 19.809 33.3167 19.8133 33.3213 19.8175L33.8037 19.3653L30.7617 16.5147L30.2793 16.9669Z"
							fill="#C9F4FE"
						/>
						<defs>
							<linearGradient
								id="paint0_linear_2015_8040"
								x1="25.5"
								y1="1"
								x2="25.5"
								y2="50"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" />
							</linearGradient>
						</defs>
					</svg>

					<div class="card-content">
						<h4>Charity scams</h4>
						<p>Fake causes, real theft</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<svg
						width="51"
						height="51"
						viewBox="0 0 51 51"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle
							cx="25.5"
							cy="25.5"
							r="25"
							fill="url(#paint0_linear_2015_8048)"
							stroke="white"
						/>
						<path
							d="M26.0008 21.9236C27.5372 21.9236 28.7921 23.1782 28.7921 24.7149V26.0106C28.7921 26.3338 28.5299 26.596 28.2067 26.596H23.7948C23.4717 26.596 23.2095 26.3338 23.2095 26.0106V24.7149C23.2095 23.1785 24.4644 21.9236 26.0008 21.9236ZM20.8402 29.1965C20.0704 29.1965 20.0704 28.0258 20.8402 28.0258H31.1613C31.9312 28.0258 31.9312 29.1965 31.1613 29.1965H20.8402ZM20.8402 34.234C20.0704 34.234 20.0704 33.0635 20.8402 33.0635H31.1613C31.9312 33.0635 31.9312 34.234 31.1613 34.234H20.8402ZM20.8402 31.7154C20.0704 31.7154 20.0704 30.5447 20.8402 30.5447H31.1613C31.9312 30.5447 31.9312 31.7154 31.1613 31.7154H20.8402ZM17.3998 14.2949H30.6085C30.7701 14.2949 30.9164 14.3604 31.0224 14.4664L35.0156 18.4596C35.1298 18.5739 35.1871 18.7238 35.1871 18.8735V37.12C35.1871 37.4431 34.9249 37.7053 34.6017 37.7053H17.3998C17.0767 37.7053 16.8145 37.4431 16.8145 37.12V14.8803C16.8145 14.5571 17.0767 14.2949 17.3998 14.2949ZM30.3662 15.4654H17.9849V36.5349H34.0166V19.1158L30.3662 15.4654ZM26.0008 17.0902C27.3041 17.0902 28.3606 18.147 28.3606 19.4503C28.3606 20.7534 27.3041 21.8102 26.0008 21.8102C24.6974 21.8102 23.6409 20.7534 23.6409 19.4503C23.6409 18.147 24.6974 17.0902 26.0008 17.0902ZM26.0008 18.2609C25.3437 18.2609 24.8113 18.7933 24.8113 19.4503C24.8113 20.1071 25.3437 20.6398 26.0008 20.6398C26.6578 20.6398 27.1902 20.1071 27.1902 19.4503C27.1902 18.7933 26.6578 18.2609 26.0008 18.2609ZM26.0008 23.094C25.1107 23.094 24.3799 23.8245 24.3799 24.7149V25.4255H27.6216V24.7149C27.6216 23.8245 26.8908 23.094 26.0008 23.094Z"
							fill="#2766DC"
						/>
						<defs>
							<linearGradient
								id="paint0_linear_2015_8048"
								x1="25.5"
								y1="1"
								x2="25.5"
								y2="50"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" />
							</linearGradient>
						</defs>
					</svg>

					<div class="card-content">
						<h4>Job offers</h4>
						<p>Scam jobs steal info</p>
					</div>
				</div>
				<div class="cover-card protection-card">
					<svg
						width="51"
						height="51"
						viewBox="0 0 51 51"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle
							cx="25.5"
							cy="25.5"
							r="25"
							fill="url(#paint0_linear_2015_8061)"
							stroke="white"
						/>
						<g clip-path="url(#clip0_2015_8061)">
							<path
								d="M35.63 32.135C34.8191 28.4857 32.8642 25.1907 30.05 22.73C30.4637 22.5038 30.7959 22.1534 30.9997 21.7282C31.2035 21.3029 31.2685 20.8244 31.1856 20.3603C31.1028 19.8961 30.8761 19.4697 30.5378 19.1413C30.1994 18.8128 29.7664 18.599 29.3 18.53L30.5 14.99C30.5372 14.8772 30.5471 14.7572 30.5288 14.6399C30.5106 14.5225 30.4647 14.4112 30.395 14.315C30.3224 14.2128 30.2253 14.1304 30.1126 14.0753C30 14.0203 29.8753 13.9944 29.75 14H22.25C22.131 14.0006 22.0139 14.0294 21.9082 14.0842C21.8026 14.139 21.7115 14.2181 21.6425 14.315C21.5728 14.4112 21.5269 14.5225 21.5087 14.6399C21.4904 14.7572 21.5003 14.8772 21.5375 14.99L22.7225 18.5C22.2561 18.569 21.8231 18.7828 21.4847 19.1113C21.1464 19.4397 20.9197 19.8661 20.8369 20.3303C20.754 20.7944 20.819 21.2729 21.0228 21.6982C21.2265 22.1234 21.5588 22.4738 21.9725 22.7C19.139 25.1682 17.1726 28.4807 16.3625 32.15C16.288 32.4925 16.2503 32.842 16.25 33.1925C16.25 34.4675 16.7565 35.6904 17.6581 36.5919C18.5597 37.4935 19.7825 38 21.0575 38H30.9425C32.2175 38 33.4403 37.4935 34.3419 36.5919C35.2435 35.6904 35.75 34.4675 35.75 33.1925C35.75 32.8366 35.7098 32.4819 35.63 32.135ZM28.7075 15.5L27.71 18.5H24.29L23.2925 15.5H28.7075ZM23 20H29C29.1989 20 29.3897 20.079 29.5303 20.2197C29.671 20.3603 29.75 20.5511 29.75 20.75C29.75 20.9489 29.671 21.1397 29.5303 21.2803C29.3897 21.421 29.1989 21.5 29 21.5H23C22.8011 21.5 22.6103 21.421 22.4697 21.2803C22.329 21.1397 22.25 20.9489 22.25 20.75C22.25 20.5511 22.329 20.3603 22.4697 20.2197C22.6103 20.079 22.8011 20 23 20ZM30.9425 36.5H21.0575C20.1809 36.498 19.3408 36.1489 18.7209 35.5291C18.1011 34.9092 17.752 34.0691 17.75 33.1925C17.7513 32.9403 17.7789 32.689 17.8325 32.4425C18.679 28.6554 20.8658 25.3019 23.99 23H28.01C31.1425 25.3117 33.3324 28.6792 34.175 32.48C34.2227 32.7146 34.2478 32.9532 34.25 33.1925C34.248 34.0691 33.8989 34.9092 33.2791 35.5291C32.6592 36.1489 31.8191 36.498 30.9425 36.5Z"
								fill="#2766DC"
							/>
							<path
								d="M26 27.5H27.5C27.6989 27.5 27.8897 27.421 28.0303 27.2803C28.171 27.1397 28.25 26.9489 28.25 26.75C28.25 26.5511 28.171 26.3603 28.0303 26.2197C27.8897 26.079 27.6989 26 27.5 26H26.75C26.75 25.8011 26.671 25.6103 26.5303 25.4697C26.3897 25.329 26.1989 25.25 26 25.25C25.8011 25.25 25.6103 25.329 25.4697 25.4697C25.329 25.6103 25.25 25.8011 25.25 26V26.135C24.754 26.315 24.337 26.6636 24.0719 27.1198C23.8069 27.5761 23.7106 28.111 23.8 28.6311C23.8893 29.1511 24.1586 29.6232 24.5608 29.9649C24.9629 30.3065 25.4723 30.4959 26 30.5C26.1989 30.5 26.3897 30.579 26.5303 30.7197C26.671 30.8603 26.75 31.0511 26.75 31.25C26.75 31.4489 26.671 31.6397 26.5303 31.7803C26.3897 31.921 26.1989 32 26 32H24.5C24.3011 32 24.1103 32.079 23.9697 32.2197C23.829 32.3603 23.75 32.5511 23.75 32.75C23.75 32.9489 23.829 33.1397 23.9697 33.2803C24.1103 33.421 24.3011 33.5 24.5 33.5H25.25C25.25 33.6989 25.329 33.8897 25.4697 34.0303C25.6103 34.171 25.8011 34.25 26 34.25C26.1989 34.25 26.3897 34.171 26.5303 34.0303C26.671 33.8897 26.75 33.6989 26.75 33.5V33.365C27.246 33.185 27.663 32.8364 27.9281 32.3802C28.1931 31.9239 28.2894 31.389 28.2 30.8689C28.1107 30.3489 27.8414 29.8768 27.4392 29.5351C27.0371 29.1935 26.5277 29.0041 26 29C25.8011 29 25.6103 28.921 25.4697 28.7803C25.329 28.6397 25.25 28.4489 25.25 28.25C25.25 28.0511 25.329 27.8603 25.4697 27.7197C25.6103 27.579 25.8011 27.5 26 27.5Z"
								fill="#2766DC"
							/>
						</g>
						<defs>
							<linearGradient
								id="paint0_linear_2015_8061"
								x1="25.5"
								y1="1"
								x2="25.5"
								y2="50"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" />
							</linearGradient>
							<clipPath id="clip0_2015_8061">
								<rect width="24" height="24" fill="white" transform="translate(14 14)" />
							</clipPath>
						</defs>
					</svg>

					<div class="card-content">
						<h4>Investment fraud</h4>
						<p>Promises hide financial traps</p>
					</div>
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
			<h2>Trust Own Customers</h2>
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
													<img width="24" height="24" src="https://img.icons8.com/fluency/48/star-half-empty.png" alt="star-half-empty"/>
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
			<div onclick={scrollPrev} role="button" tabindex="0" onkeydown={(e) => null}>
				{#key leftClicked}
					{#if leftClicked}
						<img src="/scam-sensei/right-arrow.svg" alt="Left arrow" class="left-arrow" />
					{:else}
						<img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
					{/if}
				{/key}
			</div>

			<div onclick={scrollNext} role="button" tabindex="0" onkeydown={(e) => null}>
				{#key rightClicked}
					{#if rightClicked}
						<img src="/scam-sensei/right-arrow.svg" alt="right arrow" />
					{:else}
						<img src="/scam-sensei/left-arrow.svg" alt="Right arrow" class="right-arrow" />
					{/if}
				{/key}
			</div>
		</div>
	</div>
</section>

<section class="accordion-section">
	<div class="container a-section">
		<div class="a-left">
			<div class="a-top">
				<button style="margin-bottom: 1rem; text-align: center;" class="p-btn btn">Answers Made Easy</button>
				<h1>Questions? We've Got Answers</h1>
			</div>
			<p class="a-para">
				Got a concern or need clarity? Our team is ready with quick, clear answers to help you stay
				safe.
			</p>
			<div style="width: 100%;" class="p-button">
				<button onclick={() => {
					window.location.href = '#subscription';
				}} class="btn btn-lg btn-secondary main-btn">Get Started <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<g clip-path="url(#clip0_5221_9539)">
					<path d="M16.172 10.9997L10.808 5.63568L12.222 4.22168L20 11.9997L12.222 19.7777L10.808 18.3637L16.172 12.9997H4V10.9997H16.172Z" fill="white"/>
					</g>
					<defs>
					<clipPath id="clip0_5221_9539">
					<rect width="24" height="24" fill="white"/>
					</clipPath>
					</defs>
					</svg>
					</button>

			</div>
			
		</div>
		<div class="b-left">
			<div class="accordion">
				<div class="accordion-item" class:open={openIndex === 0}>
					<div class="accordion-header" onclick={() => toggleAccordion(0)} role="button" tabindex="0">
						Will this confuse my elderly parent who isn't good with technology?
						<span class="arrow">
							<img width="24" height="24" src={openIndex === 0 ? "/scam-sensei/minus.svg" : "/scam-sensei/plus.svg"} alt="expand-arrow--v2" />
						</span>
					</div>
					<div class="accordion-content">
						Not at all! Training comes through regular text messages and emails - no apps to download or passwords to remember. Everything is clearly marked as "SCAM SENSEI TRAINING."
					</div>
				</div>
			
				<div class="accordion-item" class:open={openIndex === 1}>
					<div class="accordion-header" onclick={() => toggleAccordion(1)} role="button" tabindex="1">
						What if someone thinks a training scenario is real?
						<span class="arrow">
							<img width="24" height="24" src={openIndex === 1 ? "/scam-sensei/minus.svg" : "/scam-sensei/plus.svg"} alt="expand-arrow--v2" />
						</span>
					</div>
					<div class="accordion-content">
						If someone falls for a training scenario thinking its real they will simply receive a notification and tips for future prevention. Plus, our 24/7 toll free live companion is always available to help if anyone gets confused.
					</div>
				</div>
			
				<div class="accordion-item" class:open={openIndex === 2}>
					<div class="accordion-header" onclick={() => toggleAccordion(2)} role="button" tabindex="2">
						How quickly will we see results?
						<span class="arrow">
							<img width="24" height="24" src={openIndex === 2 ? "/scam-sensei/minus.svg" : "/scam-sensei/plus.svg"} alt="expand-arrow--v2" />
						</span>
					</div>
					<div class="accordion-content">
						Most families notice improved awareness within the first week. Real confidence builds over 30 days of consistent practice.
					</div>
				</div>
			
				<div class="accordion-item" class:open={openIndex === 3}>
					<div class="accordion-header" onclick={() => toggleAccordion(3)} role="button" tabindex="3">
						Is this really necessary for teenagers?
						<span class="arrow">
							<img width="24" height="24" src={openIndex === 3 ? "/scam-sensei/minus.svg" : "/scam-sensei/plus.svg"} alt="expand-arrow--v2" />
						</span>
					</div>
					<div class="accordion-content">
						Absolutely. Teen scam losses increased 200% in 2024, especially around fake investments and social media schemes. We make the training engaging, not preachy.
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

	
<style>
	@import url('https://fonts.cdnfonts.com/css/satoshi');
	:root{
		scroll-behavior: smooth;
	}
	section {
		font-family: 'Satoshi', sans-serif !important;
	}
	.solution-list-item {
		font-weight: 600;
		color: #1e1d27;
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

.card-p{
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
		background: url('/scam-sensei/protection-section-bg.svg');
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
	.hero-img-2{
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
		/* justify-content: center;
		display: flex;
		align-items: center;
		 */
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
		color: #2766DC;
		font-weight: 500;
		font-size: 16px;
		text-transform: uppercase;
	}

	.sub-container {
		background-image: url('/scam-sensei/subscription-bg.svg');
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center;

		margin-top: 0;
		padding: 100px 70px 60px 70px;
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
		gap: 22px;
		margin-top: 20px;
		pointer-events: none;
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
	.p-b-3-card svg {
		width: 100px;
		height: 100px;
	}
	.p-b-3-card h4 {
		font-size: 24px;
		margin-bottom: 18px;
	}
	.p-b-3-card p {
		font-size: 18px;
	}
	.p-b-3-card:hover {
		background-color: #ffffff;
		box-shadow: 0px 4px 4px 0px rgba(35, 40, 105, 0.08);
		border-radius: 8px;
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

	.carousel-2 {
		position: relative;
		width: 100%;
		max-width: 100%;
		margin: 0 auto;
	}

	.carousel-wrapper {
		overflow: hidden;
		width: 100%;
		position: relative;
		border-radius: 8px;
	}

	.carousel-slides {
		display: flex;
		transition: transform 0.5s ease-in-out;
		width: 100%;
		height: auto;
	}

	.carousel-slide {
		min-width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-shrink: 0;
		padding: 20px;
		box-sizing: border-box;
	}

	.caraousel-img {
		width: 100%;
		max-width: 600px;
		height: auto;
		object-fit: contain;
		margin: 0 auto;
		display: block;
	}

	.nav-buttons {
		display: flex;
		justify-content: space-between;
		gap: 20px;
		margin-top: 3rem;
	}
	.nav-buttons button {
		width: 60px;
		height: 12px;
		border-radius: 9999px;
		border: none;
		background: rgba(234, 241, 250, 1);
		cursor: pointer;
	}
	.nav-buttons button.selected {
		background: linear-gradient(to right, #1da1f2, #0d8ddf); /* active */
	}	
	.alert-section .container {
		padding: 2rem 2rem 4rem 2rem;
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
		/* top right bottom left */
/* border-style: solid;
border-width: 4px 4px 0px 4px;
border-color: #406587; */
		
		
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
		backdrop-filter: blur(372.789px); /* added blur */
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

	.glass-card {
		position: relative;
		background: rgba(255, 255, 255, 0.05); /* semi-transparent */
		border: 0.93px solid rgba(255, 255, 255, 0.3);
		backdrop-filter: blur(20px); /* glass effect */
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
	.protection-top h4{
		text-align: center;
	}
	.protection-top p ,.p-bottom-3-left p ,.cover-left p , .feedback-top p{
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
	.green-shadow{
		position: absolute;
		bottom: -5%;
		left: 0;
		right: 0;

		
	}
	.mobile-subscription{
		display: none;
	}
	.carousel-section{
		display: none;
	}

	.timeline-line {
		position: absolute;
		top: -20%;
		left: 11%;
		width: 77.5%; /* fixed size to match gray line */
		transform: scaleX(0); /* start collapsed */
		transform-origin: left;
		height: 4px;
		background-color: #085edb !important; /* Add !important here too */
		z-index: 2; /* Increase z-index */
		transition: transform 0.8s ease-in-out;
	}
	@media (max-width: 1200px) {
		.steps-wrapper{
			display: none;
		}
		.carousel-section{
			display: block;
		}
		
		.scam-cover .container {
			padding: 4rem 2rem 4rem 2rem;
		}
		.container {
			padding: 4rem 2rem; /* Adjusted padding for smaller screens */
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
		.p-3-img1 {
			width: 106%;
		}
		.p-3-img2 {
			width: 60%;
		}
		/* .cover-left {
			width: 100%;
		} */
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

	/* body.mobile-active .step {
		opacity: 1;
		visibility: visible;
		transition: opacity 0.8s ease;
	} */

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
		/* .protection-left .robo , .protection-left .family {
			height: 40%;
		} */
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
		.glass-card{
			width: 70%;
		}
		.circle-1{
			top:2%;
			right: 8%;
		}
		.circle-2{
			bottom:-9%;
			left: 8%;
		}

		/* .protection-content {
			display: flex;
			flex-direction: column;
			justify-content: flex-end;
			
			gap: 80px;
		} */
		#br {
			display: none;
		}
		/* .protection-content {
			display: flex;
			flex-direction: column;
			gap: 80px;
		} */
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

		.family {
			right: -4.5%;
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
		.cover-right{
			width: 100%;
		}
		.cover-right img {
			width: 100% !important;
		}
		.glass-card{
			padding: 20px 10px !important;
		}
		.glass-card h1{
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
			text-align: left;
		}

		.robo {
			position: absolute;
			top: -14% !important;
			left: -1.5% !important;
			width: 70%;
			height: auto;
		}
		.cover-left {
			text-align: left;
		}

		.family {
			position: absolute;
			top: 60%;
			right: -7%;
			width: 70%;
			height: auto;
		}
		.price-card {
			padding: 0;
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
		.p-b-3-card h4 {
			margin-bottom: 10px;
			font-size: 20px;
		}
		.p-b-3-card p {
			text-align: left;
			font-size: 16px;
		}

		.p-3-img1 {
			width: 100%;
			height: auto;
		}
		.p-3-img2 {
			width: 50%;
			height: auto;
			left: -1%;
		}
		.p-b-3-card svg {
			width: 100px !important;
			height: 100px !important;
		}
		.glass-card{
			width: 100%;
		}
		.circle-1{
			display: none;
		}
		.circle-2{
			display: none;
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
		/* .main-top {
			display: flex;
			flex-direction: column-reverse;
			gap: 30px;
		} */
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

		/* Responsive and positioned SVGs */
		/* .robo {
			position: absolute;
			bottom: 45%;
			left: -5.5%;
			width: 70%;
			height: auto;
		}

		.family {
			position: absolute;
			top: 60%;
			right: 0;
			width: 70%;
			height: auto;
		} */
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
		.p-b-3-card h4 {
			margin-bottom: 10px;
			font-size: 20px;
		}
		.p-b-3-card p {
			text-align: left;
			font-size: 16px;
		}

		.p-3-img1 {
			width: 100%;
			height: auto;
		}
		.p-3-img2 {
			width: 50%;
			height: auto;
			left: -1%;
		}
		.glass-card{
			width: 100%;
		}
		.circle-1{
			display: none;
		}
		.circle-2{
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

	/* .timeline-line {
		position: absolute;
		top: 20px;
		left: 0;
		right: 0;
		height: 4px;
		background-color: #007bff;
		z-index: 0;
	} */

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

	/* .step-icon img {
      width: 20px;
      height: 20px;
    } */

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

	/* Completed state - no transition to prevent conflicts */
	.timeline-line.completed {
		transform: scaleX(1) !important;
		background-color: #085edb !important;
		transition: none !important;
		z-index: 2 !important; /* Ensure it stays on top */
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
		/* animation: bgColorShift 2s ease-in-out forwards;
		animation: colorShift 2s ease-in-out forwards; */
	}
	/* .step-number, */
	/* .step-animated {
		animation:
			bgColorShift 2s ease-in-out forwards,
			colorShift 2s ease-in-out forwards;
	} */

	/* @keyframes bgColorShift {
		0% {
			background-color: #a2a5a833; 
		}
		25% {
			background-color: #7c8db899; 
		}
		50% {
			background-color: #4c7fd2cc; 
		}
		75% {
			background-color: #266ee8ee; 
		}
		100% {
			background-color: #085edb; 
		}
	}
	@keyframes colorShift {
		0% {
			color: #111111;
		}
		25% {
			color: #444;
		}
		50% {
			color: #888;
		}
		75% {
			color: #ccc;
		}
		100% {
			color: #ffffff;
		}
	} */

	.protection-section-2 .container{
		/* padding: 2rem 2rem 1rem 2rem; */
	}

	/* Animate takeover */
	.step:not(.hidden) .step-number {
		opacity: 1;
		transform: scale(1);
	}

	/* .step:not(.hidden) ~ .step-number-2 {
		opacity: 0;
		transform: scale(0.8);
	} */

	/* Responsive behavior */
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
		.p-bottom-3-left{
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		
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
		.unscam {
			width: 90%;
		}
		.robo {
			top: 16%;
			left: -1.5%;
			width: 60%;
		}
		.family {
			width: 60%;
			right: -1%;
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
		.p-b-3-card svg {
			height: 80px;
			width: 80px;
		}
		.p-bottom-3-right {
			display: flex;
			justify-content: center;
		}
		.p-3-img2 {
			width: 40%;
			height: auto;
			left: -6%;
			bottom: 12%;
		}
		.p-3-img1 {
			width: 90%;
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
		.a-top{
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		
		}
		.a-para{
			text-align: center;
		}
		.p-button{
			width: 100%;
			text-align: center;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		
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
		.p-b-3-card svg {
			width: 70px;
			height: 70px;
		}
		.p-b-3-card h4 {
			margin-bottom: 10px;
			font-size: 20px;
		}
		.p-b-3-card p {
			text-align: left;
			font-size: 16px;
		}

		.p-3-img1 {
			width: 100%;
			height: auto;
		}
		.p-3-img2 {
			width: 50%;
			height: auto;
			left: -1%;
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
	.a-top h3 {
		color: var(--blue-color);
		font-weight: 400;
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
		.unscam {
			width: 85%;
		}
		.robo {
			top: -13%;
			left: -0.5%;
			height: 70% !important;
		}
		.family {
			top: 80%;
			height: 70% !important;
			right: 1%;
		}
	}
	@media screen and (width: 912px) and (height: 1368px) {
		.family {
			top: 50%;
		}
	}
	@media screen and (width: 853px) and (height: 1280px) {
		.family {
			top: 50%;
		}
	}

	@media screen and (width: 768px) and (height: 1024px) {
		.robo {
			top: -10%;
			left: -8%;
		}
		.family {
			top: 71%;
			right: -7%;
		}
	}
	@media screen and (width: 820px) and (height: 1180px) {
		.robo {
			top: 13%;
			left: -1.5%;
		}
		.family {
			top: 50%;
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
	.main-sub,
	.solution-sub {
		color: #1e1d27;
	}
	.timer {
		display: flex;
		flex-direction: column;
		gap: 10px;
		align-items: center;
		font-weight: 600;

		color: #1e1d27;
	}
	.timer-text {
		font-size: 36px;

		color: #1e1d27;
	}
	.timer-count {
		font-size: 36px;
		font-family: 'Orbitron', sans-serif;

		font-weight: bold;

		letter-spacing: 4px;

		color: #ec341c;
	}
	.solution-body p {
		font-size: 16px;
		font-weight: 500;
		color: #6b7782;
	}

	.protection-content-centered {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;

		margin: 0 auto;
	}

	.protection-cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
		gap: 30px;
		margin: 40px 0;
		width: 100%;
		justify-items: center;
	}
	.protection-content-centered p {
		width: 70%;
		margin: 0 auto;
	}
	.step-span {
		color: #0029C9;
		font-weight: 700;
	}

	.caraousel-img {
		width: 100%;
		max-width: 600px;
		height: auto;
		object-fit: contain;
		margin: 0 auto;
		display: block;
	}

	/* Responsive styles for carousel */
	@media (max-width: 800px) {
		
		.mobile-subscription{
		background-color: #ffffff;
		padding: 1rem 20px;
		border-radius: 16px;
		display: flex !important;
		flex-direction: column !important;
		
		gap: 2rem !important;


		margin: 2rem auto !important;
	}
	h4 {
		font-size: 24px;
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
		.desktop-subscription{
			display: none;
		}
		
		.carousel-slide {
			padding: 15px;
		}

		.caraousel-img {
			max-width: 90%;
			max-height: 350px;
		}

		.nav-buttons {
			gap: 15px;
			margin-top: 2rem;
		}

		.nav-buttons button {
			width: 50px;
			height: 10px;
		}
	}

	@media (max-width: 768px) {
		.protection-cards-grid {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.carousel-slide {
			padding: 10px;
		}

		.caraousel-img {
			max-width: 100%;
			max-height: 300px;
		}

		.carousel-wrapper {
			height: auto;
		}


		.nav-buttons {
			gap: 10px;
			margin-top: 1.5rem;
		}

		.nav-buttons button {
			width: 40px;
			height: 8px;
		}
	}

	@media (max-width: 600px) {
		.carousel-slide {
			padding: 5px;
		}

		.caraousel-img {
			max-width: 100%;
			max-height: 250px;
		}

		
	}

	@media (max-width: 480px) {
		.carousel-slide {
			padding: 5px 2px;
		}

		.caraousel-img {
			max-width: 100%;
			max-height: 200px;
		}

		.step-header h2 {
			font-size: 1.5rem;
		}

		.step-p {
			font-size: 0.9rem;
		}

		.nav-buttons button {
			width: 30px;
			height: 6px;
		}
		.glass-card{
			width: 100% !important;
		}
		.circle-1{
			display: none !important;
		}
		.circle-2{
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
			width: 100%; /* take full width on small screens */
		}

		.right-stack {
			flex-direction: column; /* optional: side by side on small screens */
			justify-content: center;
		}
	}
	.p-button {
  background: rgba(255, 255, 255, 0.2); /* white with some transparency */
  backdrop-filter: blur(12px);

  -webkit-backdrop-filter: blur(10px); /* for Safari */
  border-radius: 999px; /* optional: rounded corners */

  /* padding: 6px; */
  width: fit-content;
  
}
#spinner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-top: 40px;
				gap: 10px;
                
            }
            #spinner > div {
                width: 24px;
                height: 24px;
                background-color: #587995;
                border-radius: 100%;
                display: inline-block;
                -webkit-animation: fuse-bouncedelay 1s infinite ease-in-out both;
                animation: fuse-bouncedelay 1s infinite ease-in-out both;
            }
            #spinner .bounce1 {
                -webkit-animation-delay: -0.32s;
                animation-delay: -0.32s;
            }
            #spinner .bounce2 {
                -webkit-animation-delay: -0.16s;
                animation-delay: -0.16s;
            }
            @-webkit-keyframes fuse-bouncedelay {
                0%, 80%, 100% {
                    -webkit-transform: scale(0)
                }
                40% {
                    -webkit-transform: scale(1.0)
                }
            }
            @keyframes fuse-bouncedelay {
                0%, 80%, 100% {
                    -webkit-transform: scale(0);
                    transform: scale(0);
                }
                40% {
                    -webkit-transform: scale(1.0);
                    transform: scale(1.0);
                }
            }
.border-gradient {
	background: linear-gradient(to bottom right, #406587, rgba(90, 101, 135, 0)); /* gradient fades to right */
 padding: 5px;
  display: inline-block; /* shrink to content width */
  border-radius: 16px; /* optional rounded corners */
}
.main-sub{
	text-transform: uppercase;
	font-size: 14px;
}

	.mobile-subscription{
		display: none;
	}

	.steps-container .timeline-line.completed {
		transform: scaleX(1) !important;
		background-color: #085edb !important;
		transition: none !important;
		z-index: 2 !important;
	}
</style>