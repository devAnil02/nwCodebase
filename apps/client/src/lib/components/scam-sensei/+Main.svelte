<script>
	import '$lib/styles/home.css';
	import Card from './+card.svelte';
	import PriceCard from './+price-card.svelte';
	import FeatureCard from './+feature-card.svelte';
	import PriceCard_2 from './+price-card-2.svelte';

	import FeedbackCard from './+feedbackCard.svelte';
	import ProtectionCard from '../ProtectionCard.svelte';
	import { onMount } from 'svelte';
	import { initTimelineSteps } from './main.js';
	import { getPlans } from './subsciptionAPIs';
	import { getCountryFromIP } from './ipService.js';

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
			console.log('Plans:', plans);
			console.log('Country Code:', countryCode, 'Country Name:', countryName);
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

	const triggerFunction = () => {
		document.querySelectorAll('.accordion-header').forEach((header) => {
			header.addEventListener('click', () => {
				const item = header.parentElement;
				const openItem = document.querySelector('.accordion-item.open');

				if (openItem && openItem !== item) {
					openItem.classList.remove('open');
				}

				item.classList.toggle('open');
			});
		});
	};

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
		console.log('rightClicked', rightClicked);
	};

	// Scroll to the previous card
	const scrollPrev = () => {
		console.log('leftClicked', leftClicked);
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
</script>

<section class="main-section">
	<div class="main-content container">
		<div class="main-top">
			<div class="top-left">
				<button id="p-btn" class="btn">The Problem</button>
				<h2 class="main-title">It Happens Every 6 Minutes in America</h2>
				<h4 class="main-sub">Another family loses their savings to a scam they never saw coming.</h4>
				<div class="Prob-p">
				<p>
					Right now, a grandmother is handing over bail money to a scammer pretending to be her
					grandchild. A father is downloading “security software” that’s quietly emptying his bank
					account.
				</p>
				
				<p>
					<span class="frustrating-truth">The frustrating truth:</span> Everyone knows scams exist. But knowing and recognizing in the moment
					of pressure are completely different skills.
				</p>
				</div>
				
			</div>

			<div class="top-right">	

			
				<div class="glass-card">
					<p>Time until next scam victim</p>
					<h1>{timerDisplay}</h1>
				  </div>
				  <img src="/scam-sensei/blue-circle.svg" alt="circle-1" class="circle-1">
				  <img src="/scam-sensei/blue-circle.svg" alt="circle-2" class="circle-2">
				  
			</div>
		</div>
	
	</div>
</section>

<section class="protection-section">
	<div class="container">
		<div class="protection-content">
			<div class="protection-left">
				<img class="unscam" src="/scam-sensei/unscammed.svg" alt="" />
				<img class="family" src="/scam-sensei/family-2.svg" alt="" />
				<img class="robo" src="/scam-sensei/robo.svg" alt="" />
			</div>
			<div class="protection-right">
				<button id="p-btn" class="btn"> Advance Protection</button>
				<h2>The Simple Solutionn <br/> That Actually Works</h2>
				<p>
					Think of it like a fire drill for scams.
				</p>
				<div class="solution-body">
					<h4 class="solution-sub">Instead of just talking about danger, we practice escaping it.</h4>
					<p>Scam Sensei sends your family safe, realistic scam simulations through text, email, and phone calls. Just like fire drills prepare you for real emergencies, our training builds automatic recognition that kicks in when it matters most.</p>
					
					<ul style="list-style: disc; padding-left: 20px;">
						<li class="solution-list-item" style="list-style: disc;">No complicated software to learn</li>
						<li class="solution-list-item" style="list-style: disc;">No tech skills required</li>
						<li class="solution-list-item" style="list-style: disc;">Works on any phone or email</li>
						<li class="solution-list-item" style="list-style: disc;">Fits right into your daily routine</li>
					</ul>
					<h4 class="solution-sub">
						It's as simple as getting a text message - but instead of falling for a scam, you're learning to spot one.
					</h4>

				</div>
				<div class="protection-cards">
					<div class="protection-card">
						<svg
							width="43"
							height="46"
							viewBox="0 0 43 46"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<rect width="43" height="46" rx="6" fill="#2766DC" fill-opacity="0.1" />
							<path
								d="M22.623 13.2594C22.1719 13.3711 21.8023 13.6289 21.5273 14.0199C21.4285 14.1617 21.3254 14.2734 21.2953 14.2734C21.1621 14.2734 20.7066 14.5484 20.5391 14.7289C20.2469 15.0469 20.1309 15.3434 20.1309 15.7773C20.1309 16.0824 20.1523 16.1812 20.2469 16.3832C20.3887 16.6969 20.6293 16.959 20.9129 17.118L21.1406 17.2469V17.5863V17.9258H20.2812H19.4219V16.9633C19.4219 16.0352 19.4176 16.0008 19.323 15.859C19.0781 15.4937 18.8762 15.5238 18.1156 16.0309C17.3766 16.525 17.2562 16.7012 17.4238 17.0277C17.5055 17.1781 17.7246 17.3242 17.875 17.3242C17.9352 17.3242 18.0684 17.277 18.1715 17.2168C18.2703 17.1566 18.3648 17.1094 18.3734 17.1094C18.382 17.1094 18.3906 17.2941 18.3906 17.5176V17.9215L15.8684 17.9344L13.3418 17.9473L13.1055 18.0633C12.7832 18.2223 12.5168 18.493 12.3578 18.8281L12.2246 19.1074V24.6719V30.2363L12.3621 30.5199C12.5297 30.8594 12.8004 31.1215 13.1398 31.2805L13.3848 31.3965L17.6215 31.4094L21.8625 31.418L21.9098 31.6199C21.9828 31.9035 22.0688 32.0496 22.3094 32.3031C22.4383 32.4406 22.6188 32.5695 22.7863 32.6469L23.0527 32.7715H26.834H30.6152L30.9031 32.6297C31.466 32.3547 31.7711 31.8605 31.7711 31.2246C31.7711 30.9453 31.7496 30.8379 31.6637 30.6445C31.5047 30.3051 28.1574 24.5086 28.007 24.3238C27.848 24.1133 27.5387 23.9242 27.225 23.834C26.7051 23.6836 26.0691 23.8598 25.7125 24.2508C25.618 24.3539 25.3258 24.818 25.0551 25.282C24.7887 25.7504 24.548 26.1328 24.5309 26.1328C24.4707 26.1328 22.9238 24.7191 22.9238 24.6633C22.9238 24.6418 23.9121 23.7223 25.1152 22.6309L27.3066 20.6371L27.3281 21.548C27.3496 22.5363 27.3668 22.5965 27.5988 22.7383C27.775 22.8457 27.9168 22.8457 28.0887 22.7383C28.3637 22.5707 28.3637 22.5664 28.3508 20.7488L28.3379 19.1074L28.2047 18.8281C28.0457 18.493 27.7793 18.2223 27.457 18.0633L27.2207 17.9473L24.6984 17.9344L22.1719 17.9215V17.5863V17.2469L22.3996 17.118C22.6832 16.959 22.9238 16.6969 23.0656 16.3832C23.1602 16.1855 23.1816 16.0781 23.1816 15.7773C23.1816 15.4465 23.1687 15.382 23.0398 15.1242C22.9496 14.9438 22.8207 14.7676 22.6875 14.6473C22.4512 14.4367 22.4555 14.4152 22.7434 14.2949C23.2246 14.0973 23.65 14.3465 23.8477 14.948C24.1227 15.7773 24.6125 16.3488 25.3602 16.7012C25.6953 16.8602 26.2109 16.9805 26.559 16.9805C26.9156 16.9805 27.4141 16.8559 27.8008 16.6711C28.1531 16.5035 28.2047 16.4562 29.4422 15.223C30.2844 14.3852 30.727 13.9125 30.7484 13.8309C30.7871 13.6633 30.7355 13.5086 30.598 13.3668C30.4563 13.2293 30.3016 13.1777 30.134 13.2207C30.0566 13.2379 29.5883 13.6676 28.832 14.4195C28.1832 15.0641 27.5645 15.6441 27.457 15.7043C26.6234 16.1812 25.5621 15.932 25.0551 15.1371C24.982 15.0211 24.866 14.7633 24.7973 14.5613C24.5523 13.8395 24.1441 13.4355 23.4738 13.2637C23.1816 13.1863 22.9195 13.1863 22.623 13.2594ZM21.9141 15.3305C22.2535 15.5324 22.2535 16.0223 21.9141 16.2242C21.4715 16.4863 20.9473 15.9664 21.2094 15.5238C21.3555 15.2746 21.6734 15.1887 21.9141 15.3305ZM18.3906 19.4898C18.3906 20.375 18.5109 20.7488 18.932 21.1957C19.2328 21.5051 19.5938 21.6941 20.0191 21.7629C20.2812 21.8016 20.3457 21.7973 20.4746 21.7371C20.6422 21.6598 20.7969 21.4406 20.7969 21.2859C20.7969 21.1613 20.7066 20.9809 20.5906 20.8777C20.5434 20.8348 20.3887 20.7832 20.234 20.7617C19.8988 20.7145 19.6625 20.5555 19.5207 20.2934C19.4305 20.1215 19.4219 20.0484 19.4219 19.5285V18.957H23.2289H27.0359L27.1648 19.0859C27.2336 19.159 27.2852 19.232 27.2766 19.2578C27.268 19.2793 25.7941 20.6328 23.998 22.2656C20.9859 25.0027 20.7152 25.2391 20.509 25.2992C20.3027 25.3594 20.2598 25.3594 20.0578 25.2992C19.8473 25.2391 19.5766 25.0027 16.5645 22.2656C14.7684 20.6328 13.2945 19.2793 13.2859 19.2578C13.2773 19.232 13.3289 19.159 13.3977 19.0859L13.5266 18.957H15.9586H18.3906V19.4898ZM15.632 22.7984C16.7492 23.8125 17.6559 24.659 17.6516 24.6762C17.643 24.6977 17.2691 25.0457 16.8223 25.4539C16.3711 25.8621 15.3785 26.7645 14.618 27.4562L13.2344 28.7152V24.6676V20.6242L13.4191 20.7875C13.518 20.8777 14.5148 21.7801 15.632 22.7984ZM19.2414 26.0383C19.6711 26.3391 20.3156 26.4293 20.8441 26.2617C21.1578 26.1672 21.3941 26.0125 21.8195 25.6258L22.1203 25.3594L23.0699 26.223C23.9723 27.0437 24.0195 27.0953 23.9637 27.1813C23.9336 27.2285 23.5039 27.9719 23.0098 28.8312L22.1117 30.3867H17.8621C13.2516 30.3867 13.4707 30.3996 13.3246 30.159C13.2559 30.0516 12.9938 30.3051 16.0016 27.5766L18.4422 25.3594L18.743 25.6258C18.9062 25.7762 19.1297 25.9609 19.2414 26.0383ZM27.0445 26.2832C27.3195 26.4164 27.3281 26.4637 27.3281 27.8086V29.0203L27.182 29.1664C27.0617 29.2867 27.0016 29.3125 26.8555 29.3125C26.7566 29.3125 26.6191 29.2781 26.5504 29.2395C26.3141 29.0977 26.2969 29.0031 26.2969 27.7785C26.2969 26.5281 26.3141 26.4336 26.5977 26.2961C26.7824 26.2016 26.8684 26.2016 27.0445 26.2832ZM27.0445 30.0645C27.2594 30.1676 27.3281 30.3266 27.3281 30.7305C27.3281 31.0742 27.3238 31.0871 27.182 31.2289C27.0617 31.3492 27.0016 31.375 26.8555 31.375C26.4902 31.375 26.2969 31.143 26.2969 30.7004C26.2969 30.3867 26.4 30.1762 26.5977 30.0773C26.7824 29.9828 26.8684 29.9828 27.0445 30.0645Z"
								fill="#2766DC"
							/>
						</svg>
						<div class="card-content">
							<h4>Smart Detection</h4>
							<p>Identifies new scam patterns</p>
						</div>
					</div>
					<div class="protection-card">
						<svg
							width="43"
							height="46"
							viewBox="0 0 43 46"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<rect width="43" height="46" rx="6" fill="#2766DC" fill-opacity="0.1" />
							<g clip-path="url(#clip0_2015_6982)">
								<path
									d="M26.5573 31.2461V29.4128C26.5573 28.4403 26.171 27.5077 25.4834 26.82C24.7957 26.1324 23.8631 25.7461 22.8906 25.7461H15.5573C14.5848 25.7461 13.6522 26.1324 12.9646 26.82C12.2769 27.5077 11.8906 28.4403 11.8906 29.4128V31.2461"
									stroke="#2766DC"
									stroke-width="1.83333"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M19.2214 22.0794C21.2464 22.0794 22.888 20.4378 22.888 18.4128C22.888 16.3877 21.2464 14.7461 19.2214 14.7461C17.1963 14.7461 15.5547 16.3877 15.5547 18.4128C15.5547 20.4378 17.1963 22.0794 19.2214 22.0794Z"
									stroke="#2766DC"
									stroke-width="1.83333"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M32.0547 31.2461V29.4127C32.0541 28.6003 31.7837 27.8111 31.2859 27.169C30.7882 26.5269 30.0913 26.0683 29.3047 25.8652"
									stroke="#2766DC"
									stroke-width="1.83333"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M25.6406 14.8652C26.4293 15.0672 27.1284 15.5259 27.6276 16.169C28.1268 16.8122 28.3978 17.6032 28.3978 18.4173C28.3978 19.2315 28.1268 20.0225 27.6276 20.6656C27.1284 21.3088 26.4293 21.7675 25.6406 21.9694"
									stroke="#2766DC"
									stroke-width="1.83333"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</g>
							<defs>
								<clipPath id="clip0_2015_6982">
									<rect
										width="22"
										height="22"
										fill="white"
										transform="translate(10.9727 11.9961)"
									/>
								</clipPath>
							</defs>
						</svg>

						<div class="card-content">
							<h4>Family Access</h4>
							<p>Monitor and manage together</p>
						</div>
					</div>
					<div class="protection-card">
						<svg
							width="43"
							height="46"
							viewBox="0 0 43 46"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<rect width="43" height="46" rx="6" fill="#2766DC" fill-opacity="0.1" />
							<path
								d="M28.6162 24.9893L28.2174 24.6685C28.1103 24.5826 28.0237 24.4738 27.9642 24.3501C27.9047 24.2263 27.8738 24.0908 27.8737 23.9535V20.2501C27.8732 18.6586 27.3205 17.1166 26.31 15.8871C25.2995 14.6576 23.8937 13.8168 22.3324 13.508C22.2563 13.2128 22.0842 12.9512 21.8432 12.7644C21.6022 12.5777 21.3059 12.4763 21.001 12.4763C20.6961 12.4763 20.3998 12.5777 20.1588 12.7644C19.9178 12.9512 19.7457 13.2128 19.6695 13.508C18.1074 13.8158 16.7006 14.6563 15.6892 15.8859C14.6778 17.1155 14.1244 18.658 14.1237 20.2501V23.9535C14.1236 24.0908 14.0927 24.2263 14.0332 24.3501C13.9737 24.4738 13.8871 24.5826 13.7799 24.6685L13.3812 24.9893C12.8996 25.3743 12.5105 25.8624 12.2424 26.4176C11.9743 26.9728 11.8341 27.5811 11.832 28.1976V28.9585C11.832 29.4447 12.0252 29.911 12.369 30.2548C12.7128 30.5986 13.1791 30.7918 13.6654 30.7918H17.4512C17.6578 31.5744 18.1176 32.2667 18.7589 32.7607C19.4002 33.2547 20.1869 33.5225 20.9964 33.5225C21.8059 33.5225 22.5926 33.2547 23.2339 32.7607C23.8752 32.2667 24.335 31.5744 24.5416 30.7918H28.332C28.8183 30.7918 29.2846 30.5986 29.6284 30.2548C29.9722 29.911 30.1654 29.4447 30.1654 28.9585V28.2068C30.1647 27.5887 30.0251 26.9786 29.757 26.4217C29.4889 25.8648 29.099 25.3753 28.6162 24.9893ZM20.9987 31.7085C20.6788 31.7065 20.3649 31.6209 20.0883 31.4601C19.8117 31.2993 19.582 31.0689 19.422 30.7918H22.5799C22.4196 31.0695 22.1892 31.3004 21.9117 31.4612C21.6342 31.6221 21.3194 31.7073 20.9987 31.7085ZM28.332 28.9585H13.6654V28.2068C13.6659 27.8633 13.7435 27.5243 13.8927 27.2149C14.0418 26.9055 14.2586 26.6336 14.527 26.4193L14.9258 26.0985C15.2474 25.841 15.507 25.5146 15.6855 25.1433C15.864 24.772 15.9568 24.3654 15.957 23.9535V20.2501C15.957 18.913 16.4882 17.6306 17.4337 16.6851C18.3792 15.7396 19.6616 15.2085 20.9987 15.2085C22.3358 15.2085 23.6182 15.7396 24.5637 16.6851C25.5092 17.6306 26.0404 18.913 26.0404 20.2501V23.9535C26.0399 24.3662 26.1324 24.7737 26.3109 25.1458C26.4894 25.5179 26.7494 25.8451 27.0716 26.103L27.4704 26.4239C27.7382 26.6377 27.9546 26.9089 28.1037 27.2175C28.2528 27.526 28.3309 27.8641 28.332 28.2068V28.9585Z"
								fill="#2766DC"
							/>
						</svg>

						<div class="card-content">
							<h4>Real-time Alerts</h4>
							<p>Instant threat notifications</p>
						</div>
					</div>
					<div class="protection-card">
						<svg
							width="43"
							height="46"
							viewBox="0 0 43 46"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<rect width="43" height="46" rx="6" fill="#2766DC" fill-opacity="0.1" />
							<g clip-path="url(#clip0_3564_7603)">
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M31.9727 33.2151H9.97266C9.69616 33.2151 9.47266 32.9916 9.47266 32.7151C9.47266 32.4386 9.69616 32.2151 9.97266 32.2151H31.9727C32.2492 32.2151 32.4727 32.4386 32.4727 32.7151C32.4727 32.9916 32.2492 33.2151 31.9727 33.2151ZM16.9727 28.2151C17.2492 28.2151 17.4727 28.4386 17.4727 28.7151C17.4727 28.9916 17.2492 29.2151 16.9727 29.2151H12.9727C12.6962 29.2151 12.4727 28.9916 12.4727 28.7151C12.4727 28.4386 12.6962 28.2151 12.9727 28.2151H13.4727V21.7151H12.9727C12.6962 21.7151 12.4727 21.4916 12.4727 21.2151C12.4727 20.9391 12.6962 20.7151 12.9727 20.7151H16.9727C17.2492 20.7151 17.4727 20.9391 17.4727 21.2151C17.4727 21.4916 17.2492 21.7151 16.9727 21.7151H16.4727V28.2151H16.9727ZM15.4727 21.7151H14.4727V28.2151H15.4727V21.7151ZM22.9727 28.2151C23.2492 28.2151 23.4727 28.4386 23.4727 28.7151C23.4727 28.9916 23.2492 29.2151 22.9727 29.2151H18.9727C18.6962 29.2151 18.4727 28.9916 18.4727 28.7151C18.4727 28.4386 18.6962 28.2151 18.9727 28.2151H19.4727V21.7151H18.9727C18.6962 21.7151 18.4727 21.4916 18.4727 21.2151C18.4727 20.9391 18.6962 20.7151 18.9727 20.7151H22.9727C23.2492 20.7151 23.4727 20.9391 23.4727 21.2151C23.4727 21.4916 23.2492 21.7151 22.9727 21.7151H22.4727V28.2151H22.9727ZM21.4727 21.7151H20.4727V28.2151H21.4727V21.7151ZM30.9727 30.7151C30.9727 30.9916 30.7492 31.2151 30.4727 31.2151H11.4727C11.1962 31.2151 10.9727 30.9916 10.9727 30.7151C10.9727 30.4386 11.1962 30.2151 11.4727 30.2151H30.4727C30.7492 30.2151 30.9727 30.4386 30.9727 30.7151ZM28.9727 28.2151C29.2492 28.2151 29.4727 28.4386 29.4727 28.7151C29.4727 28.9916 29.2492 29.2151 28.9727 29.2151H24.9727C24.6962 29.2151 24.4727 28.9916 24.4727 28.7151C24.4727 28.4386 24.6962 28.2151 24.9727 28.2151H25.4727V21.7151H24.9727C24.6962 21.7151 24.4727 21.4916 24.4727 21.2151C24.4727 20.9391 24.6962 20.7151 24.9727 20.7151H28.9727C29.2492 20.7151 29.4727 20.9391 29.4727 21.2151C29.4727 21.4916 29.2492 21.7151 28.9727 21.7151H28.4727V28.2151H28.9727ZM27.4727 21.7151H26.4727V28.2151H27.4727V21.7151ZM10.4727 18.7151L20.9727 12.9961L31.4727 18.7151V19.7151H10.4727V18.7151ZM29.2432 18.7151L20.9727 14.4391L12.6707 18.7151H29.2432Z"
									fill="#2766DC"
								/>
							</g>
							<defs>
								<clipPath id="clip0_3564_7603">
									<rect
										width="24"
										height="24"
										fill="white"
										transform="translate(8.97266 10.9961)"
									/>
								</clipPath>
							</defs>
						</svg>

						<div class="card-content">
							<h4>Bank-grade Security</h4>
							<p>Maximum data protection</p>
						</div>
					</div>
				</div>
				<button class="btn btn-lg btn-secondary main-btn"> Get Started Now </button>
			</div>
		</div>
	</div>
</section>

<section class="protection-section-2">
	<div class="container">
		<div class=" ">
		<div class="protection-content-1">
			<div class=" 	">
				<button id="p-btn" class="btn">The Problem</button>
				<h2>How Scam Sensei Trains and Protects</h2>
			</div>
				<button class="btn btn-lg btn-secondary main-btn"> <span> Get started</span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M16.172 10.9999L10.808 5.63592L12.222 4.22192L20 11.9999L12.222 19.7779L10.808 18.3639L16.172 12.9999H4V10.9999H16.172Z" fill="white"/>
					</svg>
					 </button>
				
		</div>
			<div class="protection-cards-grid">
				<ProtectionCard 
					title="For Worried Adult Children"
					quote="Finally, I can sleep knowing my parents are prepared, not just warned."
					benefits={[
						"Morning updates on your parent's progress",
						"Vigilant and self aware parents",
						"Family protection dashboard showing everyone's readiness levels"
					]}
					image="/scam-sensei/p-card-1.svg"
				/>
				
				<ProtectionCard 
					title="For Independent Seniors"
					quote="I feel confident and sharp, not scared and helpless."
					benefits={[
						"Gentle daily practice that builds confidence gradually",
						"Private learning - no embarrassment or judgment",
						"Mental exercise that's actually useful for staying safe"
					]}
					image="/scam-sensei/p-card-2.svg"
				/>
				
				<ProtectionCard 
					title="For Parents of Teens"
					quote="My teenager now spots fake investment schemes before sharing their bank info."
					benefits={[
						"Age-appropriate scenarios for teen-targeted scams",
						"Training delivered personalized for channels they actually use",
						"Builds critical thinking without feeling like a lecture"
					]}
					image="/scam-sensei/p-card-3.svg"
				/>
			</div>
			
			
		</div>
	</div>
</section>

<section class="protection-section-3">
	<div class="container content-3">
		<div class="step-header">
			<h2>We Remove Your Data from Broker Sites</h2>
			<p class="step-p">
				We don’t just stop scams — we make sure your personal information is removed from broker
				sites, reducing risks before they reach you.
			</p>
		</div>
		<div class="p-3-bottom">
			<div class="p-bottom-3-left">
				<div class="p-b-3-card">
					<svg
						width="60"
						height="60"
						viewBox="0 0 60 60"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle cx="29.64" cy="29.64" r="29.64" fill="url(#paint0_linear_4155_25092)" />
						<g clip-path="url(#clip0_4155_25092)">
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M23.1772 15.7803H26.4397C26.6321 14.2357 27.9005 13.0415 29.4391 13.0415C30.9685 13.0415 32.2298 14.2197 32.4342 15.7483L35.742 15.7803C35.9259 15.7803 36.0745 15.9263 36.0745 16.1077V19.7119C36.0745 19.8926 35.9259 20.0379 35.742 20.0379H23.1807C22.9996 20.0379 22.8476 19.8926 22.8476 19.7119V16.1077C22.8469 16.0648 22.855 16.0223 22.8713 15.9825C22.8876 15.9427 22.9118 15.9065 22.9425 15.8761C22.9732 15.8456 23.0097 15.8214 23.05 15.805C23.0903 15.7885 23.1336 15.7801 23.1772 15.7803ZM38.88 34.1475C42.9455 34.1475 46.2384 37.3854 46.2384 41.3782C46.2384 45.373 42.9433 48.6095 38.88 48.6095C34.8139 48.6095 31.5217 45.3709 31.5217 41.3782C31.5217 37.3826 34.8167 34.1475 38.88 34.1475ZM40.1314 38.6178C40.3599 38.3905 40.5021 38.2084 40.7829 38.4927L41.6948 39.4103C41.994 39.7008 41.9792 39.8711 41.6969 40.1422L40.4377 41.3789L41.6891 42.6078C41.9204 42.8324 42.1058 42.9721 41.8165 43.2487L40.8827 44.1441C40.5863 44.4388 40.413 44.4235 40.1371 44.1461L38.88 42.9102L37.6216 44.1461C37.3464 44.4235 37.1724 44.4388 36.8767 44.1441L35.9429 43.2487C35.6543 42.9721 35.8396 42.8324 36.071 42.6078L37.3216 41.3789L36.0625 40.1422C35.7809 39.8711 35.7654 39.7008 36.0646 39.4103L36.9757 38.4927C37.2573 38.2084 37.4002 38.3905 37.6279 38.6178L38.88 39.8475L40.1314 38.6178ZM19.5504 17.1622H21.2432V18.8569H19.5504C19.2129 18.8569 18.9052 18.9931 18.6838 19.2107C18.4617 19.429 18.323 19.7307 18.323 20.0615V41.9947C18.323 42.3263 18.461 42.6294 18.6824 42.8477C18.9052 43.0645 19.2129 43.2015 19.5504 43.2015H29.6386C29.7581 43.7875 29.9343 44.3554 30.1599 44.8962H19.5504C18.7432 44.8962 18.004 44.5688 17.4692 44.0433C16.9323 43.5143 16.5984 42.79 16.5984 41.9947V20.0615C16.5984 19.2635 16.9309 18.5385 17.465 18.0137C17.999 17.4889 18.7376 17.1622 19.5504 17.1622ZM40.599 32.2714V20.0615C40.599 19.7307 40.4597 19.4283 40.239 19.2093C40.0161 18.9924 39.7091 18.8569 39.371 18.8569H37.6796V17.1622H39.371C40.1802 17.1622 40.9166 17.4896 41.4521 18.0137C41.9898 18.5427 42.323 19.2684 42.323 20.0615V32.7552C41.7726 32.5425 41.1954 32.3791 40.599 32.2714ZM25.9735 31.7111C25.4692 31.7111 25.0596 31.3079 25.0596 30.8123C25.0596 30.3167 25.4692 29.9142 25.9735 29.9142H36.0766C36.581 29.9142 36.9913 30.3167 36.9913 30.8123C36.9913 31.3079 36.581 31.7111 36.0766 31.7111H25.9735ZM22.9296 29.8085C23.4934 29.8085 23.9511 30.2583 23.9511 30.8123C23.9511 31.367 23.4934 31.8168 22.9296 31.8168C22.3658 31.8168 21.9081 31.367 21.9081 30.8123C21.9081 30.2583 22.3658 29.8085 22.9296 29.8085ZM22.9296 35.2743C23.4934 35.2743 23.9511 35.7233 23.9511 36.2774C23.9511 36.8321 23.4934 37.2818 22.9296 37.2818C22.3658 37.2818 21.9081 36.8321 21.9081 36.2774C21.9081 35.7233 22.3658 35.2743 22.9296 35.2743ZM25.9743 37.1761C25.4699 37.1761 25.0596 36.773 25.0596 36.2774C25.0596 35.7817 25.4699 35.3793 25.9743 35.3793H31.7014C31.2246 35.9295 30.8148 36.5325 30.4804 37.1761H25.9743ZM22.9296 24.3449C23.4934 24.3449 23.9511 24.7939 23.9511 25.3486C23.9511 25.9027 23.4934 26.3517 22.9296 26.3517C22.3658 26.3517 21.9081 25.9027 21.9081 25.3486C21.9081 24.7939 22.3658 24.3449 22.9296 24.3449ZM25.9735 26.246C25.4692 26.246 25.0596 25.8436 25.0596 25.3479C25.0596 24.8523 25.4692 24.4492 25.9735 24.4492H36.0766C36.581 24.4492 36.9913 24.8523 36.9913 25.3479C36.9913 25.8436 36.581 26.246 36.0766 26.246H25.9735ZM29.4044 14.4429C30.2745 14.4429 30.9791 15.1359 30.9791 15.9909C30.9791 16.8452 30.2745 17.5376 29.4044 17.5376C28.535 17.5376 27.8298 16.8452 27.8298 15.9909C27.8298 15.1359 28.535 14.4429 29.4044 14.4429Z"
								fill="#2766DC"
							/>
						</g>
						<defs>
							<linearGradient
								id="paint0_linear_4155_25092"
								x1="29.64"
								y1="0"
								x2="29.64"
								y2="59.28"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" stop-opacity="0.56" />
							</linearGradient>
							<clipPath id="clip0_4155_25092">
								<rect
									width="29.64"
									height="35.568"
									fill="white"
									transform="translate(16.5984 13.0415)"
								/>
							</clipPath>
						</defs>
					</svg>

					<div class="p-3-content">
						<h4>Automated Removals</h4>
						<p>Immediate removal requests sent on your behalf.</p>
					</div>
				</div>
				<div class="p-b-3-card">
					<svg
						width="60"
						height="60"
						viewBox="0 0 60 60"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle cx="29.64" cy="29.64" r="29.64" fill="url(#paint0_linear_4155_25097)" />
						<g clip-path="url(#clip0_4155_25097)">
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M29.9521 15C35.1721 18.3203 39.8808 19.8906 43.9379 19.5182C44.2442 25.7422 43.4187 30.8594 41.6303 34.9479C41.1231 34.5471 40.5665 34.2136 39.9742 33.9557C41.4019 30.5443 42.0508 26.3125 41.7912 21.1953C38.3727 21.5104 34.3778 20.1797 29.9599 17.3672C26.1235 20.349 22.1884 21.2214 18.165 21.0104C17.9859 27.8255 19.1799 32.9688 21.4875 36.6927C23.1929 35.263 26.0975 35.4766 27.4577 33.5677C27.5298 33.4853 27.5798 33.3858 27.603 33.2786C27.603 33.2448 26.1105 31.4089 25.9755 31.1953C25.6251 30.6354 24.9658 29.8724 24.9658 29.2161C24.9799 29.006 25.056 28.8049 25.1846 28.6384C25.3131 28.4718 25.4881 28.3475 25.6874 28.2813C25.6562 27.724 25.6355 27.1615 25.6355 26.6042C25.6355 26.2734 25.6355 25.9401 25.6536 25.612C25.672 25.4427 25.7086 25.276 25.7627 25.1146C26.017 24.2774 26.572 23.5648 27.3201 23.1146C27.5883 22.9477 27.8737 22.8106 28.1715 22.7057C28.7114 22.5078 28.4492 21.6641 29.041 21.6432C30.422 21.6068 32.6958 22.8177 33.581 23.7813C34.1447 24.3598 34.4724 25.1289 34.4998 25.9375L34.4427 28.3646C34.5739 28.391 34.6961 28.4509 34.7975 28.5385C34.8988 28.6261 34.976 28.7384 35.0216 28.8646C35.2111 29.6302 34.4194 30.5833 34.0508 31.1927C33.7107 31.7552 32.4129 33.2917 32.4129 33.3021C32.4129 33.3698 32.4388 33.4505 32.5297 33.5859C32.7389 33.8722 32.9901 34.1251 33.2747 34.3359C32.731 34.6493 32.2287 35.0299 31.7795 35.4688L31.6965 35.5443C30.4102 36.8347 29.6362 38.5508 29.5192 40.3719C29.4021 42.1931 29.95 43.9947 31.0605 45.4401C30.7153 45.5911 30.3649 45.7344 30.0067 45.8698C20.9684 42.5625 15.6238 34.4557 16.0209 19.3021C20.7737 19.5625 25.4356 18.5208 29.9521 15Z"
								fill="#2766DC"
							/>
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M36.9941 34.7109C38.2058 34.7104 39.3905 35.0704 40.3982 35.7454C41.406 36.4204 42.1915 37.3801 42.6556 38.5031C43.1196 39.626 43.2413 40.8618 43.0052 42.0542C42.7692 43.2465 42.1859 44.3418 41.3293 45.2016C40.4727 46.0614 39.3812 46.647 38.1928 46.8843C37.0044 47.1217 35.7726 47.0001 34.6531 46.535C33.5336 46.0699 32.5767 45.2822 31.9034 44.2715C31.2302 43.2607 30.8708 42.0724 30.8708 40.8568C30.8715 39.2275 31.5168 37.665 32.6649 36.5127C33.813 35.3603 35.3701 34.7123 36.9941 34.7109ZM35.2446 39.9661L36.1713 40.8359L38.5827 38.3698C38.7956 38.1536 38.9306 37.9792 39.1927 38.25L40.0415 39.125C40.3219 39.401 40.3011 39.5651 40.0415 39.8229L36.6567 43.1745C36.1012 43.7214 36.1973 43.7552 35.634 43.1927L33.817 41.3698C33.7921 41.3438 33.7728 41.3129 33.7604 41.2791C33.748 41.2453 33.7427 41.2092 33.7449 41.1732C33.7471 41.1373 33.7567 41.1021 33.7731 41.0701C33.7896 41.038 33.8125 41.0097 33.8404 40.987L34.8293 39.9609C34.9773 39.8021 35.0889 39.8151 35.2498 39.9609L35.2446 39.9661Z"
								fill="#2766DC"
							/>
						</g>
						<defs>
							<linearGradient
								id="paint0_linear_4155_25097"
								x1="29.64"
								y1="0"
								x2="29.64"
								y2="59.28"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" stop-opacity="0.56" />
							</linearGradient>
							<clipPath id="clip0_4155_25097">
								<rect width="28" height="32" fill="white" transform="translate(16 15)" />
							</clipPath>
						</defs>
					</svg>

					<div class="p-3-content">
						<h4>Privacy Shield</h4>
						<p>Stops unwanted calls, emails, and identity theft attempts.</p>
					</div>
				</div>
				<div class="p-b-3-card">
					<svg
						width="60"
						height="60"
						viewBox="0 0 60 60"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<circle cx="29.64" cy="29.64" r="29.64" fill="url(#paint0_linear_4155_25102)" />
						<g clip-path="url(#clip0_4155_25102)">
							<path
								d="M44 42.2051C44 42.7844 43.8467 43.2584 43.1226 43.2584H17.3166C16.5925 43.2584 16 42.6659 16 41.9418V17.619C16 16.8949 16.474 16.7415 17.0533 16.7415C17.6326 16.7415 18.1066 16.8949 18.1066 17.619V39.8353C18.1066 40.5594 18.6991 41.1519 19.4232 41.1519H43.1226C43.8467 41.1518 44 41.6259 44 42.2051Z"
								fill="#2766DC"
							/>
							<path
								d="M41.538 25.7561C41.8425 25.9474 42.0651 25.8109 42.0325 25.4528L41.5233 19.8442C41.4907 19.4861 41.1886 19.2962 40.8518 19.4223L35.5776 21.3965C35.2409 21.5227 35.2143 21.7823 35.5188 21.9737L36.4967 22.5881C36.8012 22.7794 36.8886 23.1817 36.6907 23.4821L32.7047 29.5364C32.507 29.8367 32.0701 29.9782 31.7336 29.8509L25.5384 27.5051C25.2021 27.3777 24.7395 27.5004 24.5105 27.7776L20.6199 32.4877C20.3909 32.7649 20.202 33.286 20.2001 33.6455L20.1802 37.4922C20.1784 37.8518 20.3686 37.9227 20.6027 37.6499L25.6133 31.814C25.8477 31.5412 26.3145 31.4221 26.6506 31.5496L32.8918 33.9148C33.228 34.0422 33.6662 33.9016 33.8656 33.6023L39.4517 25.2168C39.6511 24.9175 40.0632 24.8292 40.3677 25.0205L41.538 25.7561Z"
								fill="#2766DC"
							/>
						</g>
						<defs>
							<linearGradient
								id="paint0_linear_4155_25102"
								x1="29.64"
								y1="0"
								x2="29.64"
								y2="59.28"
								gradientUnits="userSpaceOnUse"
							>
								<stop stop-color="#E2F4FE" />
								<stop offset="1" stop-color="#ADF5FE" stop-opacity="0.56" />
							</linearGradient>
							<clipPath id="clip0_4155_25102">
								<rect width="28" height="28" fill="white" transform="translate(16 16)" />
							</clipPath>
						</defs>
					</svg>

					<div class="p-3-content">
						<h4>Progress Tracking</h4>
						<p>Real-time updates so you know your data is secure.</p>
					</div>
				</div>
			</div>
			<div class="p-bottom-3-right">
				<img src="/scam-sensei/p-3-img1.svg" alt="3-img1" class="p-3-img1" />
				<img src="/scam-sensei/p-3-img2.svg" alt="3-img1" class="p-3-img2" />
			</div>
		</div>
	</div>
</section>

<section class="step-section">
	<div class="container">
		<div class="step-header">
			<h2>Getting Started Is Easier Than Ordering Coffee</h2>
			<p class="step-p">
				Your 5-Step Journey to Family Protection
			</p>
		</div>

		<div class="steps-wrapper">
			<div class="steps-container">
				<div class="timeline-line-2"></div>
				<div class="timeline-line"></div>
				<!-- Step 1 -->
				<div class="step">
					<div class="step-number">1</div>

					<div class="step-icon">
						<svg
							width="46"
							height="47"
							viewBox="0 0 46 47"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<rect
								x="0.5"
								y="0.517578"
								width="45"
								height="45"
								rx="22.5"
								fill="#085EDB"
								stroke="white"
							/>
							<path
								d="M28 31.0176V29.0176C28 27.9567 27.5786 26.9393 26.8284 26.1892C26.0783 25.439 25.0609 25.0176 24 25.0176H16C14.9391 25.0176 13.9217 25.439 13.1716 26.1892C12.4214 26.9393 12 27.9567 12 29.0176V31.0176"
								stroke="white"
								stroke-width="1.83333"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<path
								d="M20 21.0176C22.2091 21.0176 24 19.2267 24 17.0176C24 14.8084 22.2091 13.0176 20 13.0176C17.7909 13.0176 16 14.8084 16 17.0176C16 19.2267 17.7909 21.0176 20 21.0176Z"
								stroke="white"
								stroke-width="1.83333"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M33.0778 19.0567C32.1737 18.1609 30.7282 18.1422 29.7918 18.9849C28.8551 18.1422 27.4101 18.1609 26.5056 19.0567C25.5737 19.9794 25.5737 21.4752 26.5056 22.3984C26.7719 22.6622 29.2589 25.1239 29.2589 25.1239C29.5536 25.4159 30.0302 25.4159 30.3246 25.1239C30.3246 25.1239 33.0479 22.4281 33.078 22.3984C34.0102 21.4752 34.0102 19.9794 33.0778 19.0567ZM32.7228 22.0467L29.9694 24.7722C29.8715 24.8696 29.7118 24.8696 29.6144 24.7722L26.861 22.0467C26.1262 21.3193 26.1262 20.1358 26.861 19.4084C27.5695 18.7072 28.7084 18.6825 29.454 19.3531L29.7918 19.657L30.1293 19.3531C30.8752 18.6825 32.0141 18.7069 32.7225 19.4084C33.4574 20.1355 33.4574 21.3191 32.7228 22.0467Z"
								fill="white"
							/>
							<path
								d="M29.7917 18.4333C30.8889 17.6779 32.4037 17.7744 33.3851 18.7465L33.58 18.9596C34.486 20.0595 34.4213 21.6831 33.3861 22.7085L33.3851 22.7096H33.384C33.3835 22.71 33.3827 22.7109 33.3819 22.7117C33.3802 22.7133 33.3784 22.7163 33.3755 22.7191C33.3695 22.725 33.3606 22.7331 33.3499 22.7437C33.3283 22.765 33.2969 22.7959 33.2583 22.8342C33.181 22.9107 33.0724 23.0182 32.9429 23.1463C32.6834 23.4032 32.3403 23.744 31.998 24.0828C31.6558 24.4215 31.3141 24.7586 31.0583 25.0118C30.9306 25.1382 30.8239 25.2438 30.7494 25.3175C30.7122 25.3544 30.6831 25.3841 30.6631 25.4038C30.6531 25.4137 30.6448 25.4211 30.6397 25.4262C30.6374 25.4285 30.6356 25.4303 30.6343 25.4315L30.6333 25.4336H30.6322C30.1966 25.8654 29.5097 25.8923 29.0427 25.5146L28.9522 25.4336L28.9245 25.4059C28.9063 25.3879 28.8795 25.3617 28.8456 25.3282C28.7771 25.2603 28.6788 25.1622 28.5601 25.0448C28.3228 24.8099 28.0034 24.4943 27.6759 24.1701L26.1993 22.7085C25.0951 21.6146 25.0949 19.84 26.1993 18.7465L26.4071 18.5601C27.3853 17.7652 28.769 17.7301 29.7917 18.4333ZM33.0782 19.0565C32.1742 18.1608 30.7291 18.1424 29.7927 18.9851C28.8561 18.1424 27.4107 18.1607 26.5061 19.0565C25.5742 19.9792 25.5742 21.4753 26.5061 22.3985C26.7727 22.6625 29.2601 25.1236 29.2601 25.1236C29.5548 25.4154 30.031 25.4155 30.3254 25.1236C30.3484 25.1008 33.0344 22.4416 33.0782 22.3985C34.0104 21.4753 34.0106 19.9792 33.0782 19.0565ZM30.1304 19.3527C30.8763 18.6825 32.0151 18.7067 32.7235 19.4081C33.4583 20.1352 33.4581 21.3193 32.7235 22.0469L29.9696 24.7721C29.8716 24.8692 29.7121 24.8694 29.6148 24.7721L26.862 22.0469C26.1271 21.3195 26.1271 20.1355 26.862 19.4081C27.5704 18.7071 28.7095 18.6822 29.455 19.3527L29.7927 19.6574L30.1304 19.3527ZM32.4167 19.7181C31.8741 19.1808 30.9968 19.1593 30.4213 19.6765L30.4223 19.6776L30.0846 19.9812L29.7927 20.2444L29.5008 19.9812L29.1631 19.6776C28.624 19.1927 27.8198 19.1804 27.2743 19.6233L27.1688 19.7181C26.6064 20.2747 26.6064 21.1803 27.1688 21.7369L29.7917 24.3331L32.4167 21.7369L32.5147 21.6282C32.9454 21.1052 32.9453 20.3494 32.5147 19.8267L32.4167 19.7181Z"
								fill="white"
							/>
						</svg>
					</div>
					<div class="step-title"> Choose Your Protection Focus</div>
					<div class="step-desc">
						Tell us who you're protecting - yourself, elderly parents, or teenagers. We customize everything for their specific needs.
					</div>
				</div>

				<!-- Step 2 -->

				<div class="step-wrapper">
					<div class="step-number-2">2</div>

					<div class="step hidden">
						<div class="step-number">2</div>
						<div class="step-icon">
							<svg
								width="46"
								height="47"
								viewBox="0 0 46 47"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<rect
									x="0.5"
									y="0.517578"
									width="45"
									height="45"
									rx="22.5"
									fill="#085EDB"
									stroke="white"
								/>
								<path
									d="M33.7871 23.043C33.7871 21.5662 32.7139 20.3347 31.3069 20.088L31.0466 19.4617C31.8679 18.2917 31.7554 16.6635 30.7114 15.6187C29.7019 14.6092 28.0121 14.478 26.8676 15.2827L26.2414 15.0232C25.9946 13.6162 24.7639 12.543 23.2871 12.543C21.8104 12.543 20.5789 13.6162 20.3321 15.0232L19.7059 15.2827C18.5374 14.463 16.9076 14.574 15.8629 15.6187C15.2959 16.185 14.9839 16.9387 14.9839 17.7405C14.9839 18.3652 15.1736 18.9615 15.5269 19.4625L15.2674 20.088C13.8596 20.3347 12.7871 21.5662 12.7871 23.043C12.7871 24.5205 13.8604 25.7512 15.2674 25.998L15.5269 26.6235C14.7064 27.7942 14.8181 29.4225 15.8629 30.4672C16.8709 31.476 18.5636 31.608 19.7066 30.8032L20.3329 31.0627C20.5796 32.4697 21.8111 33.543 23.2879 33.543C24.7654 33.543 25.9961 32.4697 26.2421 31.0627L26.8684 30.8025C28.0376 31.6237 29.6659 31.5127 30.7121 30.4672C31.2791 29.9002 31.5911 29.1472 31.5911 28.3455C31.5911 27.7207 31.4006 27.1245 31.0481 26.6235L31.3076 25.998C32.7139 25.752 33.7871 24.5212 33.7871 23.043ZM30.7871 24.5445C30.4841 24.5445 30.2104 24.7267 30.0941 25.0072L29.4881 26.4682C29.3719 26.7487 29.4364 27.0712 29.6509 27.2857C29.9344 27.5692 30.0904 27.9457 30.0904 28.3462C30.0904 28.7475 29.9344 29.124 29.6509 29.4075C29.0659 29.9925 28.1126 29.991 27.5291 29.4075C27.3146 29.193 26.9921 29.1285 26.7116 29.2447L25.2499 29.8507C24.9694 29.967 24.7871 30.2407 24.7871 30.5437C24.7871 31.371 24.1144 32.0437 23.2871 32.0437C22.4599 32.0437 21.7871 31.371 21.7871 30.5437C21.7871 30.2407 21.6041 29.9662 21.3244 29.8507L19.8619 29.2447C19.5806 29.1285 19.2596 29.193 19.0444 29.4075C18.4774 29.9745 17.4904 29.9745 16.9234 29.4075C16.3384 28.8225 16.3384 27.8707 16.9234 27.2857C17.1379 27.0712 17.2024 26.7487 17.0861 26.4682L16.4801 25.0072C16.3639 24.7267 16.0901 24.5445 15.7871 24.5445C14.9599 24.5445 14.2871 23.8717 14.2871 23.0437C14.2871 22.2165 14.9599 21.5437 15.7871 21.5437C16.0901 21.5437 16.3639 21.3607 16.4801 21.081L17.0861 19.6185C17.2024 19.338 17.1379 19.0155 16.9234 18.801C16.6399 18.5175 16.4839 18.141 16.4839 17.7405C16.4839 17.34 16.6399 16.9627 16.9234 16.6792C17.5084 16.0942 18.4601 16.0942 19.0451 16.6792C19.2596 16.8937 19.5821 16.9567 19.8626 16.842L21.3244 16.236C21.6041 16.1197 21.7871 15.846 21.7871 15.543C21.7871 14.7157 22.4599 14.043 23.2871 14.043C24.1144 14.043 24.7871 14.7157 24.7871 15.543C24.7871 15.846 24.9701 16.1197 25.2499 16.236L26.7124 16.842C26.9929 16.9575 27.3154 16.8945 27.5299 16.6792C28.0969 16.1122 29.0839 16.1122 29.6509 16.6792C30.2351 17.2642 30.2351 18.216 29.6509 18.801C29.4364 19.0155 29.3719 19.338 29.4881 19.6185L30.0941 21.081C30.2096 21.36 30.4841 21.543 30.7871 21.543C31.6144 21.543 32.2871 22.2157 32.2871 23.043C32.2871 23.871 31.6144 24.5445 30.7871 24.5445Z"
									fill="white"
								/>
								<path
									d="M23.2871 19.293C21.2194 19.293 19.5371 20.9752 19.5371 23.043C19.5371 25.1107 21.2194 26.793 23.2871 26.793C23.7011 26.793 24.0371 26.4577 24.0371 26.043C24.0371 25.6282 23.7011 25.293 23.2871 25.293C22.0466 25.293 21.0371 24.2835 21.0371 23.043C21.0371 21.8025 22.0466 20.793 23.2871 20.793C24.5276 20.793 25.5371 21.8025 25.5371 23.043C25.5371 23.4795 25.4126 23.9025 25.1764 24.267C24.9506 24.6142 25.0496 25.0785 25.3976 25.3042C25.7449 25.53 26.2091 25.4317 26.4349 25.083C26.8286 24.4755 27.0371 23.7697 27.0371 23.043C27.0371 20.9752 25.3549 19.293 23.2871 19.293Z"
									fill="white"
								/>
							</svg>
						</div>
						<div class="step-title"> Pick Your Training Channels</div>
						<div class="step-desc">
							Select which ways your family prefers to communicate - text messages, emails, or phone calls. We'll practice through those channels
						</div>
					</div>
				</div>
				<!-- Step 3 -->
				<div class="step-wrapper">
					<div class="step-number-2">3</div>
					<div class="step hidden">
						<div class="step-number">3</div>
						<div class="step-icon">
							<svg
								width="46"
								height="47"
								viewBox="0 0 46 47"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<rect
									x="0.5"
									y="0.517578"
									width="45"
									height="45"
									rx="22.5"
									fill="#085EDB"
									stroke="white"
								/>
								<g clip-path="url(#clip0_2015_8963)">
									<path
										d="M28.3645 31.3516C28.2699 31.3145 28.1673 31.293 28.0586 31.293C27.9499 31.293 27.8473 31.3145 27.7527 31.3516C27.6581 31.3906 27.5716 31.4453 27.5011 31.5156L27.4951 31.5195C27.4548 31.5586 27.4166 31.6035 27.3864 31.6523C27.3703 31.6777 27.3542 31.7051 27.3401 31.7344H26.0702V30.6641C25.875 30.752 25.6717 30.8184 25.4644 30.8594C25.4282 30.8672 25.394 30.873 25.3577 30.8789V32.0781C25.3577 32.1738 25.398 32.2598 25.4624 32.3223C25.5268 32.3848 25.6153 32.4238 25.714 32.4238H27.3522C27.3643 32.4473 27.3784 32.4707 27.3945 32.4941C27.4226 32.5352 27.4548 32.5742 27.4911 32.6094L27.4971 32.6152C27.5696 32.6855 27.6581 32.7441 27.7567 32.7832C27.8513 32.8203 27.954 32.8418 28.0626 32.8418C28.1673 32.8418 28.2699 32.8223 28.3625 32.7852L28.3686 32.7832C28.4672 32.7441 28.5537 32.6855 28.6282 32.6152C28.7006 32.5449 28.761 32.459 28.8013 32.3633C28.8395 32.2715 28.8616 32.1719 28.8616 32.0664C28.8616 31.9629 28.8395 31.8633 28.8013 31.7695C28.761 31.6738 28.7006 31.5879 28.6282 31.5176C28.5517 31.4492 28.4631 31.3906 28.3645 31.3516ZM22.5582 24.0273H21.0689L20.8556 24.707H19.5152L21.1152 20.582H22.5522L24.1462 24.707H22.7716L22.5582 24.0273ZM22.2805 23.1328L21.8156 21.6504L21.3487 23.1328H22.2805ZM24.5165 20.5801H25.8347V24.7051H24.5165V20.5801ZM23.5122 16.3516C23.2948 16.5039 23.0936 16.709 22.9185 16.9746C22.9104 16.9883 22.8984 17 22.8843 17.0078C22.8299 17.041 22.7575 17.0254 22.7233 16.9746C22.5482 16.709 22.3469 16.5039 22.1296 16.3516C21.8961 16.1875 21.6445 16.084 21.3849 16.0332H21.3809C21.1273 15.9824 20.8677 15.9824 20.6181 16.0254C20.3545 16.0703 20.0989 16.1641 19.8694 16.293C19.642 16.4219 19.4367 16.5879 19.2657 16.7793C19.1006 16.9648 18.9678 17.1777 18.8813 17.4062C18.8672 17.4414 18.8551 17.4785 18.843 17.5176C18.833 17.5527 18.8209 17.5918 18.8128 17.6309C18.8028 17.6816 18.7585 17.7188 18.7021 17.7207C18.4325 17.7598 18.1648 17.8555 17.9152 17.998C17.6616 18.1445 17.4262 18.3438 17.2229 18.582C17.0216 18.8203 16.8526 19.1016 16.7318 19.4141C16.6191 19.707 16.5507 20.0293 16.5366 20.3711C16.5346 20.416 16.5346 20.459 16.5346 20.5039C16.5346 20.5449 16.5366 20.5879 16.5366 20.6328C16.5386 20.6699 16.5225 20.709 16.4883 20.7324C16.3233 20.8477 16.1743 20.9668 16.0415 21.0898C15.9067 21.2168 15.7879 21.3477 15.6853 21.4824C15.5182 21.7031 15.3955 21.9336 15.313 22.166C15.2264 22.4082 15.1842 22.6562 15.1801 22.9004C15.1781 23.1348 15.2103 23.3672 15.2787 23.5918C15.3472 23.8203 15.4518 24.043 15.5867 24.25C15.6631 24.3691 15.7497 24.4863 15.8443 24.5957C15.9409 24.707 16.0455 24.8125 16.1582 24.9121C16.1864 24.9375 16.2025 24.9785 16.1945 25.0176C16.1623 25.166 16.1462 25.3125 16.1401 25.457C16.1361 25.6055 16.1442 25.752 16.1643 25.8945C16.2025 26.1562 16.281 26.4062 16.3917 26.6367C16.5084 26.8828 16.6614 27.1074 16.8385 27.3047C17.0096 27.498 17.2048 27.666 17.4141 27.8047C17.6254 27.9453 17.8488 28.0547 18.0782 28.1309C18.1809 28.1641 18.2855 28.1914 18.3922 28.2109C18.4928 28.2305 18.5935 28.2422 18.6921 28.2461C18.7464 28.2441 18.7967 28.2812 18.8088 28.3359C18.8611 28.5684 18.9577 28.7871 19.0906 28.9844C19.2294 29.1914 19.4045 29.375 19.6058 29.5273C19.8594 29.7188 20.1572 29.8633 20.4712 29.9395C20.767 30.0117 21.079 30.0254 21.3849 29.9629C21.6586 29.9082 21.9243 29.7949 22.1698 29.6152C22.3952 29.4492 22.6045 29.2266 22.7796 28.9375C22.7897 28.9199 22.8058 28.9062 22.8259 28.8965C22.8823 28.8672 22.9527 28.8887 22.9829 28.9434C23.1278 29.2051 23.3049 29.4141 23.5021 29.5723C23.7155 29.7422 23.9509 29.8574 24.1985 29.9238C24.5145 30.0078 24.8445 30.0078 25.1645 29.9434C25.5067 29.875 25.8367 29.7305 26.1205 29.5312C26.3439 29.377 26.5411 29.1875 26.6981 28.9727C26.847 28.7715 26.9577 28.5469 27.0221 28.3105C27.0302 28.2656 27.0664 28.2266 27.1167 28.2188C27.4126 28.168 27.7044 28.0488 27.9721 27.8711C28.2397 27.6934 28.4833 27.459 28.6825 27.1797C28.8657 26.9219 29.0126 26.625 29.1072 26.3008C29.1957 25.998 29.238 25.6699 29.2239 25.3242C29.2199 25.2852 29.238 25.2461 29.2742 25.2227C29.4473 25.1074 29.6003 24.9863 29.7371 24.8633C29.876 24.7344 29.9987 24.6016 30.1034 24.4629C30.2644 24.252 30.3831 24.0332 30.4657 23.8086C30.5502 23.5762 30.5945 23.3398 30.6025 23.1035C30.6086 22.875 30.5804 22.6484 30.52 22.4258C30.4596 22.2012 30.365 21.9844 30.2423 21.7793L30.2382 21.7754C30.1577 21.6406 30.0631 21.5117 29.9585 21.3867C29.8538 21.2617 29.7351 21.1445 29.6083 21.0332C29.5781 21.0078 29.562 20.9668 29.5701 20.9258C29.5982 20.791 29.6164 20.6562 29.6224 20.5234C29.6284 20.3887 29.6244 20.2559 29.6103 20.125C29.5801 19.8535 29.5057 19.5957 29.397 19.3555C29.2823 19.1016 29.1293 18.8672 28.9502 18.6621C28.7771 18.4629 28.5779 18.2891 28.3645 18.1445C28.1512 18 27.9238 17.8867 27.6923 17.8105L27.6863 17.8086C27.5635 17.7676 27.4387 17.7383 27.316 17.7188H27.312C27.1912 17.6992 27.0704 17.6914 26.9517 17.6934C26.8974 17.6973 26.845 17.6621 26.8309 17.6074C26.8108 17.5273 26.7847 17.4492 26.7545 17.373C26.7223 17.2949 26.686 17.2188 26.6438 17.1426C26.5351 16.9473 26.3922 16.7676 26.2252 16.6133C26.0541 16.4551 25.8589 16.3203 25.6496 16.2168C25.4342 16.1113 25.1987 16.0371 24.9572 16.0039C24.7278 15.9727 24.4923 15.9766 24.2609 16.0234C24.0013 16.084 23.7457 16.1875 23.5122 16.3516ZM26.8028 18.5508C26.8169 18.5078 26.8571 18.4746 26.9074 18.4707C26.9919 18.4648 27.0785 18.4688 27.165 18.4824C27.2536 18.4961 27.3421 18.5176 27.4307 18.5469C27.5977 18.6016 27.7648 18.6855 27.9197 18.791C28.0727 18.8945 28.2176 19.0215 28.3424 19.166L28.3444 19.1699C28.4752 19.3203 28.5859 19.4883 28.6684 19.6719C28.7469 19.8438 28.7992 20.0273 28.8214 20.2207C28.8355 20.3496 28.8355 20.4844 28.8194 20.6211C28.8053 20.748 28.7751 20.8789 28.7288 21.0098L28.7268 21.0176C28.6986 21.0996 28.7006 21.1855 28.7268 21.2617C28.755 21.3398 28.8073 21.4102 28.8818 21.457L28.8878 21.4609C29.0287 21.5625 29.1535 21.6738 29.2621 21.791C29.3748 21.9102 29.4714 22.0391 29.5519 22.1719C29.6405 22.3184 29.7089 22.4707 29.7512 22.627C29.7955 22.7812 29.8156 22.9375 29.8096 23.0918C29.8055 23.252 29.7733 23.4121 29.715 23.5703C29.6586 23.7207 29.5761 23.8691 29.4674 24.0137L29.4654 24.0156C29.3668 24.1465 29.242 24.2754 29.0951 24.3984C28.9542 24.5156 28.7912 24.627 28.604 24.7344L28.598 24.7383C28.5235 24.7793 28.4692 24.8418 28.437 24.9141C28.4048 24.9863 28.3947 25.0664 28.4108 25.1445L28.4128 25.1602C28.4511 25.459 28.433 25.7441 28.3706 26.0039C28.3021 26.2871 28.1834 26.541 28.0284 26.7578C27.9097 26.9238 27.7728 27.0664 27.6259 27.1797C27.475 27.2969 27.3119 27.3828 27.1449 27.4355H27.1429C27.0825 27.4531 27.0161 27.4199 26.998 27.3613C26.7706 26.6406 26.3781 26.4082 25.714 26.0762L25.6999 26.0684C25.6073 26.0254 25.5067 26.0215 25.4161 26.0488C25.3255 26.0762 25.247 26.1367 25.2008 26.2246L25.1947 26.2363C25.1504 26.3262 25.1464 26.4238 25.1746 26.5117C25.2048 26.5996 25.2692 26.6777 25.3618 26.7246C25.9172 27 26.3278 27.209 26.3218 27.8848C26.3197 28.0859 26.2553 28.2812 26.1467 28.457C26.0319 28.6426 25.8669 28.8086 25.6757 28.9434C25.4805 29.0801 25.2611 29.1797 25.0357 29.2285C24.8204 29.2773 24.599 29.2793 24.3917 29.2246C24.0415 29.1309 23.8141 28.9043 23.6611 28.6289C23.5162 28.3672 23.4357 28.0625 23.3774 27.7852C23.3733 27.7754 23.3733 27.7637 23.3733 27.7539C23.3733 27.6133 23.2606 27.5215 23.1137 27.4805C23.0493 27.4609 22.9789 27.4531 22.9104 27.4531C22.84 27.4531 22.7716 27.4629 22.7072 27.4805C22.5623 27.5234 22.4496 27.6152 22.4496 27.7539C22.4496 27.7637 22.4475 27.7715 22.4455 27.7812C22.3328 28.2148 22.1698 28.541 21.9786 28.7754C21.7552 29.0508 21.4936 29.2012 21.2239 29.2559C21.0267 29.2949 20.8234 29.2852 20.6302 29.2363C20.4269 29.1836 20.2337 29.0879 20.0647 28.9629C19.8976 28.8359 19.7587 28.6816 19.6621 28.5078C19.5696 28.3418 19.5152 28.1582 19.5152 27.9707C19.5152 27.2598 19.958 27.0215 20.5436 26.7305C20.6362 26.6836 20.7006 26.6055 20.7308 26.5176C20.761 26.4277 20.755 26.3281 20.7087 26.2363C20.6604 26.1465 20.5799 26.084 20.4893 26.0547C20.3987 26.0273 20.2981 26.0312 20.2055 26.0742L20.1995 26.0762C19.5092 26.418 19.0966 26.668 18.8491 27.4121C18.835 27.4609 18.7867 27.498 18.7323 27.4961C18.6639 27.4941 18.5955 27.4863 18.525 27.4727C18.4566 27.459 18.3882 27.4414 18.3238 27.418C18.1608 27.3633 17.9977 27.2832 17.8448 27.1816C17.6938 27.0801 17.553 26.959 17.4282 26.8184C17.2994 26.6738 17.1887 26.5117 17.1042 26.334C17.0236 26.168 16.9673 25.9902 16.9391 25.8047V25.8008C16.919 25.6641 16.915 25.5215 16.9311 25.375C16.9452 25.2383 16.9753 25.0957 17.0257 24.9551L17.0277 24.9492C17.0558 24.8691 17.0538 24.7852 17.0297 24.7109L17.0277 24.707C17.0015 24.6289 16.9492 24.5605 16.8767 24.5117L16.8727 24.5078C16.7439 24.4141 16.6272 24.3145 16.5245 24.2051C16.4199 24.0957 16.3273 23.9785 16.2508 23.8574C16.1582 23.7109 16.0858 23.5547 16.0375 23.3945C15.9912 23.2383 15.967 23.0781 15.9691 22.9141C15.9711 22.748 16.0013 22.5781 16.0616 22.4121C16.12 22.2539 16.2045 22.0957 16.3213 21.9414C16.4199 21.8105 16.5406 21.6816 16.6855 21.5586C16.8244 21.4395 16.9814 21.3262 17.1625 21.2188C17.2289 21.1797 17.2772 21.125 17.3094 21.0625L17.3114 21.0566C17.3436 20.9922 17.3557 20.9199 17.3457 20.8477C17.3436 20.8398 17.3436 20.832 17.3436 20.8242V20.8203C17.3336 20.752 17.3275 20.6836 17.3235 20.6172C17.3195 20.5449 17.3195 20.4727 17.3215 20.4023C17.3316 20.1465 17.3819 19.9062 17.4644 19.6895C17.553 19.457 17.6777 19.248 17.8267 19.0703C17.9494 18.9238 18.0903 18.8008 18.2372 18.7051C18.3842 18.6094 18.5391 18.541 18.6981 18.502C18.7585 18.4844 18.8249 18.5176 18.843 18.5762C18.9678 18.959 19.1248 19.1992 19.4247 19.4707L19.4367 19.4805C19.5112 19.5469 19.6078 19.5781 19.7024 19.5742C19.797 19.5703 19.8896 19.5332 19.958 19.4609L19.964 19.4531C20.0325 19.3809 20.0647 19.2871 20.0606 19.1953C20.0566 19.1035 20.0164 19.0117 19.9399 18.9414C19.6984 18.7246 19.644 18.5898 19.5716 18.3711C19.487 18.1191 19.5011 17.873 19.5836 17.6543C19.64 17.5039 19.7286 17.3633 19.8413 17.2402C19.9519 17.1172 20.0868 17.0078 20.2357 16.9238L20.2418 16.9199C20.3947 16.834 20.5597 16.7715 20.7308 16.7402C20.8938 16.7109 21.0609 16.709 21.2239 16.7422C21.4533 16.7891 21.6787 16.9062 21.878 17.1094C22.0531 17.2871 22.208 17.5332 22.3308 17.8574L22.3328 17.8613C22.3751 17.9883 22.5119 18.0625 22.673 18.0918C22.7454 18.1055 22.8219 18.1094 22.8964 18.1055H22.8984C22.9748 18.1016 23.0473 18.0879 23.1157 18.0664C23.2365 18.0273 23.3311 17.9648 23.3532 17.8848V17.8398C23.3532 17.6133 23.4921 17.373 23.6833 17.1758C23.8926 16.9609 24.1723 16.791 24.4078 16.7441C24.5567 16.7148 24.7077 16.7129 24.8546 16.7344C25.0075 16.7578 25.1565 16.8047 25.2974 16.873L25.3094 16.877C25.4523 16.9473 25.5831 17.0371 25.6979 17.1426C25.8106 17.248 25.9072 17.3672 25.9796 17.498C26.0943 17.7031 26.1467 17.9375 26.1104 18.1855C26.0782 18.4023 26.0702 18.5391 25.883 18.7559L25.881 18.7578C25.8146 18.834 25.7864 18.9297 25.7945 19.0234C25.8025 19.1133 25.8448 19.2012 25.9192 19.2637L25.9313 19.2734C26.0098 19.3359 26.1064 19.3613 26.201 19.3535C26.2936 19.3457 26.3842 19.3047 26.4486 19.2324L26.4586 19.2188C26.6518 18.9961 26.7142 18.832 26.8028 18.5508ZM31.2224 28.1094C31.1842 28.0176 31.162 27.918 31.162 27.8125C31.162 27.707 31.1842 27.6074 31.2224 27.5156C31.2626 27.4238 31.319 27.3398 31.3914 27.2715L31.3955 27.2656C31.4357 27.2266 31.482 27.1895 31.5323 27.1602C31.5585 27.1445 31.5867 27.1289 31.6169 27.1152V25.8828H30.0551C30.0571 25.8027 30.0571 25.7227 30.0531 25.6406C30.0491 25.5957 30.0692 25.5508 30.1094 25.5254C30.2704 25.418 30.4174 25.3066 30.5502 25.1914H31.9711C32.0697 25.1914 32.1582 25.2305 32.2226 25.293C32.287 25.3555 32.3273 25.4414 32.3273 25.5371V27.127C32.3514 27.1387 32.3756 27.1523 32.3997 27.168C32.442 27.1953 32.4823 27.2266 32.5185 27.2617L32.5245 27.2676C32.597 27.3379 32.6574 27.4238 32.6976 27.5195C32.7358 27.6113 32.758 27.7109 32.758 27.8164C32.758 27.918 32.7379 28.0156 32.6996 28.1074L32.6976 28.1133C32.6574 28.209 32.597 28.293 32.5245 28.3652C32.4521 28.4355 32.3635 28.4941 32.2649 28.5332C32.1703 28.5703 32.0677 28.5918 31.959 28.5918C31.8523 28.5918 31.7497 28.5703 31.6531 28.5332C31.5545 28.4941 31.4659 28.4355 31.3935 28.3652C31.323 28.291 31.2626 28.2051 31.2224 28.1094ZM33.4845 24.1543H31.3613C31.3975 24.0781 31.4297 24.002 31.4579 23.9238C31.5142 23.7715 31.5545 23.6172 31.5786 23.4629H33.4845C33.4986 23.4375 33.5127 23.4121 33.5288 23.3867C33.559 23.3398 33.5952 23.2969 33.6335 23.2598C33.7079 23.1875 33.7945 23.1309 33.8931 23.0918C33.9877 23.0547 34.0903 23.0332 34.199 23.0332C34.3036 23.0332 34.4043 23.0527 34.4989 23.0898L34.5049 23.0918C34.6035 23.1309 34.6901 23.1895 34.7645 23.2598C34.837 23.3301 34.8974 23.416 34.9376 23.5117C34.9758 23.6035 34.998 23.7031 34.998 23.8086C34.998 23.9121 34.9758 24.0117 34.9376 24.1055C34.8974 24.2012 34.837 24.2871 34.7645 24.3574C34.6921 24.4277 34.6035 24.4863 34.5049 24.5254C34.4103 24.5625 34.3077 24.584 34.199 24.584C34.0943 24.584 33.9937 24.5645 33.8991 24.5273L33.8931 24.5254C33.7945 24.4863 33.7079 24.4277 33.6335 24.3574C33.5952 24.3203 33.561 24.2793 33.5308 24.2344L33.5268 24.2285C33.5127 24.2051 33.4986 24.1797 33.4845 24.1543ZM34.1608 22.2637H31.4901C31.4216 22.0449 31.325 21.832 31.2043 21.6289L31.2003 21.623C31.1902 21.6055 31.1801 21.5898 31.1701 21.5723H33.8065V19.3164C33.7864 19.3047 33.7663 19.293 33.7462 19.2793C33.7059 19.252 33.6697 19.2227 33.6355 19.1895C33.563 19.1191 33.5026 19.0332 33.4624 18.9375C33.4242 18.8457 33.402 18.7461 33.402 18.6406C33.402 18.5371 33.4242 18.4355 33.4624 18.3437C33.5026 18.248 33.563 18.1641 33.6355 18.0918C33.7079 18.0215 33.7965 17.9629 33.8951 17.9238C33.9897 17.8867 34.0923 17.8652 34.201 17.8652C34.3077 17.8652 34.4103 17.8867 34.5069 17.9238C34.6055 17.9629 34.6941 18.0215 34.7665 18.0918C34.839 18.1621 34.8994 18.248 34.9396 18.3437C34.9779 18.4355 35 18.5352 35 18.6406C35 18.7422 34.9799 18.8398 34.9416 18.9316L34.9396 18.9375C34.8994 19.0332 34.839 19.1172 34.7665 19.1895C34.7223 19.2324 34.6699 19.2715 34.6156 19.3047C34.5854 19.3223 34.5512 19.3398 34.519 19.3535V21.916C34.519 22.0117 34.4787 22.0977 34.4143 22.1602C34.3479 22.2246 34.2594 22.2637 34.1608 22.2637ZM31.3693 20.5957H30.4596C30.4838 20.4668 30.4979 20.3379 30.5039 20.209C30.5079 20.1055 30.5079 20.0039 30.5019 19.9043H31.0131V18.8848C30.9849 18.8711 30.9587 18.8574 30.9326 18.8398C30.8843 18.8105 30.84 18.7754 30.7977 18.7344C30.7253 18.6641 30.6649 18.5781 30.6247 18.4824C30.5864 18.3906 30.5643 18.291 30.5643 18.1875C30.5643 18.084 30.5864 17.9844 30.6247 17.8906C30.6649 17.7988 30.7213 17.7148 30.7917 17.6445L30.7977 17.6387C30.8702 17.5684 30.9587 17.5098 31.0574 17.4707C31.1519 17.4336 31.2546 17.4121 31.3633 17.4121C31.4719 17.4121 31.5746 17.4336 31.6692 17.4707C31.7638 17.5098 31.8503 17.5645 31.9228 17.6348L31.9288 17.6387C32.0013 17.709 32.0596 17.791 32.0999 17.8848L32.1019 17.8906C32.1401 17.9824 32.1623 18.082 32.1623 18.1875C32.1623 18.291 32.1401 18.3926 32.1019 18.4844C32.0616 18.5762 32.0053 18.6602 31.9348 18.7305L31.9288 18.7363C31.8906 18.7734 31.8483 18.8066 31.8 18.8379C31.7758 18.8535 31.7517 18.8672 31.7255 18.8789V20.25C31.7255 20.3457 31.6853 20.4316 31.6209 20.4941C31.5565 20.5566 31.4659 20.5957 31.3693 20.5957ZM17.2652 14.6836C17.3597 14.7207 17.4624 14.7422 17.5711 14.7422C17.6797 14.7422 17.7824 14.7207 17.877 14.6836C17.9716 14.6445 18.0581 14.5898 18.1286 14.5195L18.1346 14.5156C18.1748 14.4766 18.2131 14.4316 18.2433 14.3828C18.2594 14.3574 18.2755 14.3301 18.2896 14.3008H19.5595V15.3652C19.7829 15.25 20.0244 15.166 20.2719 15.1172V13.9551C20.2719 13.8594 20.2317 13.7734 20.1673 13.7109C20.1029 13.6484 20.0143 13.6094 19.9157 13.6094H18.2775C18.2654 13.5859 18.2513 13.5625 18.2352 13.5391C18.207 13.498 18.1748 13.459 18.1386 13.4238L18.1326 13.418C18.0601 13.3477 17.9716 13.2891 17.873 13.25C17.7784 13.2129 17.6757 13.1914 17.567 13.1914C17.4624 13.1914 17.3597 13.2109 17.2672 13.248L17.2611 13.25C17.1625 13.2891 17.076 13.3477 17.0015 13.418C16.9291 13.4883 16.8687 13.5742 16.8284 13.6699C16.7902 13.7617 16.7681 13.8613 16.7681 13.9668C16.7681 14.0703 16.7902 14.1699 16.8284 14.2637C16.8687 14.3594 16.9291 14.4453 17.0015 14.5156C17.08 14.5859 17.1665 14.6445 17.2652 14.6836ZM21.3426 12.4883V15.1562C21.5801 15.2227 21.8116 15.3281 22.0289 15.4805L22.0531 15.498C22.0531 15.4922 22.0551 15.4863 22.0551 15.4805V12.4883C22.0813 12.4746 22.1074 12.4609 22.1336 12.4453C22.1819 12.416 22.2262 12.3809 22.2644 12.3438C22.3369 12.2715 22.3972 12.1875 22.4375 12.0918C22.4757 12 22.4979 11.9004 22.4979 11.7949C22.4979 11.6934 22.4777 11.5957 22.4395 11.5039L22.4375 11.498C22.3972 11.4023 22.3369 11.3184 22.2644 11.2461C22.1919 11.1758 22.1034 11.1172 22.0048 11.0781C21.9102 11.041 21.8075 11.0195 21.6989 11.0195C21.5922 11.0195 21.4896 11.041 21.393 11.0781C21.2943 11.1172 21.2058 11.1758 21.1333 11.2461C21.0609 11.3164 21.0005 11.4023 20.9603 11.498C20.922 11.5898 20.8999 11.6895 20.8999 11.7949C20.8999 11.8965 20.92 11.9941 20.9582 12.0859L20.9603 12.0918C21.0005 12.1875 21.0609 12.2715 21.1333 12.3438C21.1716 12.3809 21.2138 12.4141 21.2601 12.4434L21.2642 12.4453C21.2903 12.4609 21.3145 12.4746 21.3426 12.4883ZM23.2888 11.832V15.7344C23.3854 15.6387 23.488 15.5547 23.5927 15.4805C23.7235 15.3887 23.8604 15.3125 24.0013 15.2539V12.1758H26.3258C26.3379 12.1953 26.3499 12.2148 26.364 12.2344C26.3922 12.2734 26.4224 12.3086 26.4566 12.3418C26.5291 12.4121 26.6176 12.4707 26.7162 12.5098C26.8108 12.5469 26.9135 12.5684 27.0221 12.5684C27.1288 12.5684 27.2335 12.5469 27.328 12.5098C27.4267 12.4707 27.5152 12.4121 27.5877 12.3418C27.6601 12.2715 27.7205 12.1855 27.7608 12.0898C27.799 11.998 27.8211 11.8984 27.8211 11.793C27.8211 11.6895 27.799 11.5898 27.7608 11.4961C27.7205 11.4004 27.6601 11.3145 27.5877 11.2441C27.5112 11.1738 27.4226 11.1152 27.324 11.0762C27.2294 11.0391 27.1268 11.0176 27.0201 11.0176C26.9155 11.0176 26.8148 11.0371 26.7203 11.0742L26.7142 11.0762C26.6156 11.1152 26.5291 11.1738 26.4546 11.2441C26.4103 11.2871 26.3701 11.3379 26.3358 11.3906C26.3177 11.4199 26.2996 11.4531 26.2855 11.4844H23.645C23.5464 11.4844 23.4579 11.5234 23.3935 11.5859C23.3291 11.6504 23.2888 11.7363 23.2888 11.832ZM25.0075 14.541V15.0762C25.08 15.0801 25.1545 15.0859 25.2269 15.0977C25.396 15.1211 25.561 15.1621 25.72 15.2188V14.8887H26.7706C26.7847 14.916 26.7987 14.9414 26.8169 14.9668C26.847 15.0137 26.8833 15.0566 26.9255 15.0977C26.998 15.168 27.0865 15.2266 27.1852 15.2656C27.2797 15.3027 27.3824 15.3242 27.4891 15.3242C27.5957 15.3242 27.6984 15.3027 27.795 15.2656C27.8896 15.2266 27.9761 15.1719 28.0486 15.1035L28.0546 15.0977C28.127 15.0273 28.1874 14.9414 28.2277 14.8457C28.2659 14.7539 28.288 14.6543 28.288 14.5488C28.288 14.4434 28.2659 14.3438 28.2277 14.252C28.1874 14.1602 28.1311 14.0762 28.0586 14.0059L28.0546 14C27.9821 13.9297 27.8976 13.873 27.801 13.834L27.795 13.832C27.7004 13.7949 27.5977 13.7734 27.4891 13.7734C27.3824 13.7734 27.2777 13.7949 27.1831 13.832C27.0886 13.8711 27.002 13.9258 26.9296 13.9941L26.9235 14C26.8853 14.0371 26.8511 14.0781 26.8189 14.125C26.8028 14.1484 26.7887 14.1719 26.7766 14.1973H25.3638C25.2652 14.1973 25.1766 14.2363 25.1122 14.2988C25.0478 14.3594 25.0075 14.4453 25.0075 14.541ZM14.7776 17.8926C14.8158 17.9844 14.838 18.084 14.838 18.1895C14.838 18.2949 14.8158 18.3945 14.7776 18.4863C14.7374 18.5781 14.681 18.6621 14.6086 18.7305L14.6045 18.7363C14.5643 18.7754 14.518 18.8125 14.4677 18.8418C14.4415 18.8574 14.4133 18.873 14.3831 18.8867V20.1191H15.7014V20.1797C15.7014 20.2266 15.7034 20.2754 15.7054 20.3262C15.7094 20.3691 15.6893 20.4121 15.6511 20.4395C15.478 20.5586 15.323 20.6836 15.1821 20.8105H14.0309C13.9323 20.8105 13.8438 20.7715 13.7794 20.709C13.715 20.6465 13.6747 20.5605 13.6747 20.4648V18.875C13.6506 18.8633 13.6264 18.8496 13.6023 18.834C13.56 18.8066 13.5197 18.7754 13.4835 18.7402L13.4775 18.7344C13.405 18.6641 13.3447 18.5781 13.3044 18.4824C13.2662 18.3906 13.244 18.291 13.244 18.1855C13.244 18.084 13.2642 17.9863 13.3024 17.8945L13.3044 17.8887C13.3447 17.793 13.405 17.709 13.4775 17.6367C13.5499 17.5664 13.6385 17.5078 13.7371 17.4688C13.8317 17.4316 13.9343 17.4102 14.043 17.4102C14.1497 17.4102 14.2523 17.4316 14.3489 17.4688C14.4475 17.5078 14.5361 17.5664 14.6086 17.6367C14.677 17.7109 14.7374 17.7969 14.7776 17.8926ZM12.5155 21.8477H14.4073C14.3751 21.918 14.3469 21.9902 14.3208 22.0605C14.2644 22.2188 14.2242 22.377 14.2 22.5371H12.5155C12.5014 22.5625 12.4873 22.5879 12.4712 22.6133C12.441 22.6602 12.4048 22.7031 12.3665 22.7402C12.2921 22.8125 12.2055 22.8691 12.1069 22.9082C12.0123 22.9453 11.9097 22.9668 11.801 22.9668C11.6964 22.9668 11.5957 22.9473 11.5011 22.9102L11.4951 22.9082C11.3965 22.8691 11.3099 22.8105 11.2355 22.7402C11.163 22.6699 11.1026 22.584 11.0624 22.4883C11.0242 22.3965 11.002 22.2969 11.002 22.1914C11.002 22.0879 11.0242 21.9883 11.0624 21.8945C11.1026 21.7988 11.163 21.7129 11.2355 21.6426C11.3079 21.5723 11.3965 21.5137 11.4951 21.4746C11.5897 21.4375 11.6923 21.416 11.801 21.416C11.9057 21.416 12.0063 21.4355 12.1009 21.4727L12.1069 21.4746C12.2055 21.5137 12.2921 21.5723 12.3665 21.6426C12.4048 21.6797 12.439 21.7207 12.4692 21.7656L12.4732 21.7715C12.4873 21.7969 12.5014 21.8223 12.5155 21.8477ZM11.8392 23.7383H14.3006C14.3771 23.9746 14.4878 24.2031 14.6287 24.4199V24.4219L14.6327 24.4297H12.1935V26.6855C12.2136 26.6973 12.2337 26.709 12.2538 26.7227C12.2941 26.75 12.3303 26.7793 12.3645 26.8125C12.437 26.8828 12.4974 26.9688 12.5376 27.0645C12.5758 27.1562 12.598 27.2559 12.598 27.3613C12.598 27.4648 12.5758 27.5664 12.5376 27.6582C12.4974 27.7539 12.437 27.8379 12.3645 27.9102C12.2921 27.9805 12.2035 28.0391 12.1049 28.0781C12.0103 28.1152 11.9077 28.1367 11.799 28.1367C11.6923 28.1367 11.5897 28.1152 11.4931 28.0781C11.3945 28.0391 11.3059 27.9805 11.2335 27.9102C11.161 27.834 11.1006 27.748 11.0604 27.6543C11.0221 27.5625 11 27.4629 11 27.3574C11 27.2559 11.0201 27.1582 11.0584 27.0664L11.0604 27.0605C11.1006 26.9648 11.161 26.8809 11.2335 26.8086C11.2777 26.7656 11.3301 26.7266 11.3844 26.6934C11.4146 26.6758 11.4488 26.6582 11.481 26.6445V24.082C11.481 23.9863 11.5213 23.9004 11.5857 23.8379C11.6521 23.7773 11.7406 23.7383 11.8392 23.7383ZM14.6307 25.4062H15.2948C15.2727 25.5352 15.2606 25.6621 15.2566 25.7871C15.2526 25.8926 15.2546 25.9961 15.2626 26.0977H14.9869V27.1172C15.0151 27.1309 15.0413 27.1445 15.0674 27.1621C15.1157 27.1914 15.16 27.2266 15.2023 27.2676C15.2747 27.3379 15.3351 27.4238 15.3753 27.5195C15.4136 27.6113 15.4357 27.7109 15.4357 27.8164C15.4357 27.9219 15.4136 28.0195 15.3753 28.1133C15.3351 28.2051 15.2787 28.2891 15.2083 28.3594L15.2023 28.3652C15.1298 28.4355 15.0413 28.4941 14.9426 28.5332C14.8481 28.5703 14.7454 28.5918 14.6367 28.5918C14.5281 28.5918 14.4254 28.5703 14.3308 28.5332C14.2362 28.4941 14.1497 28.4395 14.0772 28.3691L14.0712 28.3652C13.9987 28.2949 13.9404 28.2129 13.9001 28.1191L13.8981 28.1133C13.8599 28.0215 13.8377 27.9219 13.8377 27.8164C13.8377 27.7129 13.8599 27.6113 13.8981 27.5195C13.9384 27.4277 13.9947 27.3438 14.0652 27.2734L14.0712 27.2676C14.1094 27.2305 14.1517 27.1973 14.2 27.166C14.2242 27.1504 14.2483 27.1367 14.2745 27.125V25.7539C14.2745 25.6582 14.3147 25.5723 14.3791 25.5098C14.4435 25.4434 14.5321 25.4062 14.6307 25.4062ZM24.2891 33.5469V30.8145C24.0375 30.7383 23.8 30.6152 23.5826 30.4414L23.5786 30.4375V33.5488C23.5525 33.5625 23.5263 33.5762 23.5001 33.5918C23.4518 33.6211 23.4075 33.6562 23.3693 33.6934C23.2969 33.7656 23.2365 33.8496 23.1962 33.9453C23.158 34.0371 23.1358 34.1367 23.1358 34.2422C23.1358 34.3438 23.156 34.4414 23.1942 34.5332L23.1962 34.5391C23.2365 34.6348 23.2969 34.7188 23.3693 34.791C23.4418 34.8613 23.5303 34.9199 23.6289 34.959C23.7235 34.9961 23.8262 35.0176 23.9348 35.0176C24.0415 35.0176 24.1442 34.9961 24.2408 34.959C24.3394 34.9199 24.4279 34.8613 24.5004 34.791C24.5728 34.7207 24.6332 34.6348 24.6735 34.5391C24.7117 34.4473 24.7338 34.3477 24.7338 34.2422C24.7338 34.1406 24.7137 34.043 24.6755 33.9512L24.6735 33.9453C24.6332 33.8496 24.5728 33.7656 24.5004 33.6934C24.4621 33.6562 24.4199 33.623 24.3736 33.5938L24.3675 33.5898C24.3414 33.5742 24.3152 33.5605 24.2891 33.5469ZM22.3409 34.2031V30.2656C22.2564 30.3496 22.1678 30.4238 22.0752 30.4922C21.9323 30.5977 21.7834 30.6816 21.6284 30.748V33.8613H19.3039C19.2918 33.8418 19.2797 33.8223 19.2657 33.8027C19.2375 33.7637 19.2073 33.7285 19.1731 33.6953C19.1006 33.625 19.0121 33.5664 18.9135 33.5273C18.8189 33.4902 18.7162 33.4688 18.6075 33.4688C18.5009 33.4688 18.3962 33.4902 18.3016 33.5273C18.203 33.5664 18.1165 33.625 18.042 33.6953C17.9696 33.7656 17.9092 33.8516 17.8689 33.9473C17.8307 34.0391 17.8086 34.1387 17.8086 34.2441C17.8086 34.3477 17.8307 34.4473 17.8689 34.541C17.9092 34.6367 17.9696 34.7227 18.042 34.793C18.1145 34.8633 18.203 34.9219 18.3016 34.9609C18.3962 34.998 18.4989 35.0195 18.6075 35.0195C18.7122 35.0195 18.8128 35 18.9074 34.9629L18.9135 34.9609C19.0121 34.9219 19.0986 34.8633 19.1731 34.793C19.2174 34.75 19.2576 34.6992 19.2918 34.6465C19.3099 34.6172 19.3281 34.584 19.3421 34.5527H21.9826C22.0813 34.5527 22.1698 34.5137 22.2342 34.4512C22.3006 34.3848 22.3409 34.2988 22.3409 34.2031ZM20.6221 31.4941V30.9258C20.4652 30.918 20.3082 30.8945 20.1552 30.8574C20.0727 30.8379 19.9902 30.8125 19.9097 30.7852V31.1504H18.8591C18.845 31.123 18.8309 31.0977 18.8128 31.0723C18.7826 31.0254 18.7464 30.9824 18.7042 30.9414C18.6317 30.8711 18.5431 30.8125 18.4445 30.7734C18.3499 30.7363 18.2473 30.7148 18.1406 30.7148C18.034 30.7148 17.9313 30.7363 17.8347 30.7734C17.7401 30.8125 17.6536 30.8672 17.5811 30.9355L17.5751 30.9395C17.5026 31.0098 17.4423 31.0957 17.402 31.1914C17.3638 31.2832 17.3416 31.3828 17.3416 31.4883C17.3416 31.5938 17.3638 31.6934 17.402 31.7852C17.4423 31.877 17.4986 31.9609 17.5711 32.0312L17.5751 32.0371C17.6475 32.1074 17.7321 32.1641 17.8287 32.2031L17.8347 32.2051C17.9293 32.2422 18.0319 32.2637 18.1406 32.2637C18.2473 32.2637 18.3499 32.2422 18.4465 32.2051C18.5411 32.166 18.6277 32.1113 18.7001 32.043L18.7062 32.0371C18.7444 32 18.7786 31.959 18.8108 31.9121C18.8269 31.8887 18.841 31.8652 18.8531 31.8398H20.2659C20.3645 31.8398 20.4531 31.8008 20.5175 31.7383C20.5819 31.6758 20.6221 31.5898 20.6221 31.4941Z"
										fill="white"
									/>
								</g>
								<defs>
									<clipPath id="clip0_2015_8963">
										<rect width="24" height="24" fill="white" transform="translate(11 11.0176)" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="step-title">Scam Drills Go Live</div>
						<div class="step-desc">
							Receive simple, clearly-marked training scenarios that gradually build recognition skills. No pressure, no confusion.
						</div>
					</div>
				</div>

				<!-- Step 4 -->

				<div class="step-wrapper">
					<div class="step-number-2">4</div>
					<div class="step hidden">
						<div class="step-number">4</div>
						<div class="step-icon">
							<svg
								width="46"
								height="47"
								viewBox="0 0 46 47"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<rect
									x="0.5"
									y="0.517578"
									width="45"
									height="45"
									rx="22.5"
									fill="#085EDB"
									stroke="white"
								/>
								<path
									d="M14.9809 20.1968C15.0675 20.1968 15.1556 20.1807 15.2409 20.1467L26.4741 15.6708L25.9606 16.865C25.8072 17.2217 25.9721 17.6353 26.3288 17.7887C26.4193 17.8276 26.5136 17.8461 26.6063 17.8461C26.8787 17.8461 27.1381 17.6867 27.2525 17.4205L28.4366 14.6671C28.4375 14.6649 28.4381 14.6628 28.4389 14.6607C28.447 14.6415 28.4544 14.622 28.4607 14.6021C28.4641 14.5915 28.4665 14.5808 28.4693 14.5702C28.4724 14.5587 28.4758 14.5473 28.4783 14.5357C28.4809 14.5235 28.4825 14.5113 28.4845 14.4991C28.4861 14.4887 28.4881 14.4783 28.4893 14.4678C28.4907 14.4557 28.4912 14.4436 28.4919 14.4315C28.4925 14.4206 28.4936 14.4098 28.4936 14.3989C28.4938 14.3874 28.4931 14.376 28.4927 14.3646C28.4923 14.3531 28.4921 14.3415 28.4912 14.33C28.4902 14.3188 28.4884 14.3077 28.4869 14.2966C28.4854 14.285 28.4842 14.2734 28.482 14.2618C28.4797 14.2492 28.4764 14.2369 28.4734 14.2246C28.471 14.2147 28.4691 14.2047 28.4662 14.1948C28.4599 14.1725 28.4524 14.1507 28.4438 14.1292V14.1291C28.4352 14.1075 28.4255 14.0865 28.4149 14.0659C28.41 14.0565 28.4044 14.0477 28.3992 14.0386C28.393 14.0279 28.3871 14.0169 28.3803 14.0065C28.3737 13.9962 28.3663 13.9867 28.3592 13.9768C28.3529 13.9681 28.3469 13.9592 28.3401 13.9507C28.3326 13.9413 28.3244 13.9325 28.3164 13.9234C28.3091 13.9153 28.3022 13.9068 28.2945 13.899C28.2865 13.8907 28.2779 13.8832 28.2695 13.8754C28.2611 13.8675 28.2529 13.8595 28.244 13.852C28.2354 13.8447 28.2262 13.8381 28.2171 13.8312C28.2079 13.8242 28.199 13.8169 28.1894 13.8103C28.1786 13.8029 28.1673 13.7963 28.1561 13.7895C28.1477 13.7844 28.1396 13.7789 28.1309 13.7741C28.1105 13.7628 28.0896 13.7525 28.0683 13.7433L25.315 12.5593C24.9584 12.4059 24.5447 12.5707 24.3912 12.9275C24.2378 13.2842 24.4027 13.6978 24.7594 13.8512L25.9532 14.3646L14.7204 18.8404C14.3597 18.9841 14.1837 19.3931 14.3275 19.7538C14.4372 20.0292 14.7015 20.1968 14.9809 20.1968Z"
									fill="white"
								/>
								<path
									d="M12.4062 27.3198C12.4062 26.8592 12.781 26.4845 13.2416 26.4845C13.7022 26.4845 14.0769 26.8592 14.0769 27.3198V32.125H12.4062V27.3198ZM18.912 24.3616C18.912 24.138 18.9987 23.9283 19.157 23.7703C19.3141 23.6129 19.5238 23.5262 19.7473 23.5262C19.9706 23.5262 20.1801 23.6129 20.3381 23.7712C20.4958 23.9286 20.5827 24.1383 20.5827 24.3616V32.125H18.912V24.3616ZM25.4173 21.8828C25.4173 21.4222 25.7921 21.0475 26.2527 21.0475C26.7133 21.0475 27.088 21.4222 27.088 21.8828V32.125H25.4173V21.8828ZM31.9231 18.429C31.9231 17.9684 32.2978 17.5938 32.7584 17.5938C33.219 17.5938 33.5938 17.9684 33.5938 18.429V32.125H31.9231V18.429ZM32.7584 16.1875C31.5224 16.1875 30.5169 17.1931 30.5169 18.429V32.125H28.4942V21.8828C28.4942 20.6468 27.4887 19.6412 26.2527 19.6412C25.0167 19.6412 24.0111 20.6468 24.0111 21.8828V32.125H21.9889V24.3616C21.9889 23.7622 21.7555 23.1991 21.3324 22.7768C20.9096 22.3533 20.3467 22.12 19.7473 22.12C19.1477 22.12 18.5846 22.3533 18.1626 22.776C17.739 23.1989 17.5058 23.762 17.5058 24.3616V32.125H15.4831V27.3198C15.4831 26.0838 14.4776 25.0783 13.2416 25.0783C12.0056 25.0783 11 26.0838 11 27.3198V32.8281C11 33.2164 11.3148 33.5312 11.7031 33.5312H34.2969C34.6852 33.5312 35 33.2164 35 32.8281V18.429C35 17.1931 33.9944 16.1875 32.7584 16.1875Z"
									fill="white"
								/>
							</svg>
						</div>
						<div class="step-title"> Watch Progress Build</div>
						<div class="step-desc">
							See real improvement through easy-to-understand reports. Celebrate wins and identify areas for a little extra practice.
						</div>
					</div>
				</div>

				<!-- Step 5 -->
				<div class="step-wrapper">
					<div class="step-number-2">5</div>
					<div class="step hidden">
						<div class="step-number">5</div>
						<div class="step-icon">
							<svg
								width="46"
								height="47"
								viewBox="0 0 46 47"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<rect
									x="0.5"
									y="0.517578"
									width="45"
									height="45"
									rx="22.5"
									fill="#085EDB"
									stroke="white"
								/>
								<path
									d="M17.4773 29.793C16.9212 29.7931 16.372 29.6695 15.8695 29.4312C15.367 29.1929 14.9238 28.8457 14.5721 28.415C14.2203 27.9843 13.9687 27.4807 13.8356 26.9407C13.7025 26.4007 13.6911 25.8379 13.8023 25.293C13.9954 24.431 14.4798 23.662 15.1739 23.1155C15.8679 22.569 16.7291 22.2785 17.6123 22.293H18.7898V29.793H17.4773Z"
									stroke="white"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M29.1016 29.793C29.6577 29.7931 30.2069 29.6695 30.7094 29.4312C31.2119 29.1929 31.655 28.8457 32.0068 28.415C32.3586 27.9843 32.6102 27.4807 32.7433 26.9407C32.8764 26.4007 32.8878 25.8379 32.7766 25.293C32.5834 24.431 32.0991 23.662 31.405 23.1155C30.711 22.569 29.8498 22.2785 28.9666 22.293H27.7891V29.793H29.1016Z"
									stroke="white"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M16.5382 22.2929V21.4079C16.5111 19.8625 17.0089 18.3536 17.9502 17.1276C18.8915 15.9016 20.2207 15.031 21.7207 14.6579C22.7147 14.4206 23.7497 14.4121 24.7476 14.633C25.7454 14.854 26.6801 15.2987 27.481 15.9335C28.282 16.5683 28.9283 17.3768 29.3712 18.2978C29.8142 19.2188 30.0422 20.2284 30.0382 21.2504V22.2929"
									stroke="white"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M18.7891 29.793C18.7891 30.3897 19.0261 30.962 19.4481 31.384C19.87 31.8059 20.4423 32.043 21.0391 32.043"
									stroke="white"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path
									d="M23.2891 32.793C23.7033 32.793 24.0391 32.4572 24.0391 32.043C24.0391 31.6288 23.7033 31.293 23.2891 31.293C22.8748 31.293 22.5391 31.6288 22.5391 32.043C22.5391 32.4572 22.8748 32.793 23.2891 32.793Z"
									fill="white"
								/>
								<path
									d="M16.9141 22.668V29.418"
									stroke="white"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
								<path d="M29.2891 22.293H27.7891V29.793H29.2891V22.293Z" fill="white" />
							</svg>
						</div>
						<div class="step-title"> 24/7 Instant Support</div>
						<div class="step-desc">
							If you ever run into something suspicious in real life, just call our toll-free <span class="step-span">Unscammy Live Companion </span> line for instant verification and guidance.
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<section class="subscription-section">
	<div class="sub-container container">
		<div class="sub-top">
			<div class="sub-top-left">
				<h2>Choose Your Scam Sensei Plan</h2>
			</div>
			<div class="sub-top-right">
				<button id="p-btn" class="btn">Start your free trial today</button>
				<p>
					Get complete protection with AI training, deepfake call defense, personal data cleanup,
					scam insurance, and real-time support.
				</p>
			</div>
		</div>
		<div class="price-card">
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
	</div>
</section>

<section class="alert-section">
	<div class="container alert-content">
		<div class="step-header">
			<h2>We’ve Sent You Practical Scam Trainings</h2>
			<p class="step-p">
				Stay ahead of scammers with training messages delivered straight to your email and messenger
				— teaching you how to spot and stop real threats in seconds.
			</p>
		</div>
		<div class="carousel-2">
			<div 
				class="carousel-wrapper"
				ontouchstart={handleTouchStart}
				ontouchend={handleTouchEnd}
			>
				<div class="carousel-slides" style="transform: translateX(-{currentIndex * 100}%)">
					{#each images as img, index}
						<div class="carousel-slide">
							<img src={img} alt="Alert Image" class="caraousel-img" />
						</div>
					{/each}
				</div>
			</div>
		</div>

		<div class="nav-buttons">
			{#each images as _, i}
				<button
					class:selected={i === currentIndex}
					onclick={() => goToSlide(i)}
					aria-label="nav-btn"
				></button>
			{/each}
		</div>
	</div>
</section>

<section class="scam-cover">
	<div class="container cover-content">
		<div class="cover-left protection-right">
			<button id="p-btn" class="btn"> Scam Scenarios We Cover</button>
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
			<button id="p-btn" class="btn"> Testimonials</button>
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
														<img
															width="24"
															height="24"
															src="https://img.icons8.com/fluency/24/undefined.png"
															alt="undefined"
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
				<h3>Any questions?</h3>
				<span>We Got You</span>
			</div>
			<p class="a-para">
				Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
				been the industry's standard dummy text ever since the 1500s.
			</p>
			<button class="btn btn-lg btn-secondary main-btn">Get Protected Now</button>
		</div>
		<div class="b-left">
			<div class="accordion">
				<div class="accordion-item open">
					<div class="accordion-header">
						Will this confuse my elderly parent who isn't good with technology?
						<span class="arrow"
							><img
								width="18"
								height="18"
								src="https://img.icons8.com/ios/18/expand-arrow--v2.png"
								alt="expand-arrow--v2"
							/></span
						>
					</div>
					<div class="accordion-content">
						Not at all! Training comes through regular text messages and emails - no apps to download or passwords to remember. Everything is clearly marked as "SCAM SENSEI TRAINING."
					</div>
				</div>

				<div class="accordion-item">
					<div
						class="accordion-header"
						onclick={triggerFunction()}
						role="button"
						tabindex="0"
						onkeydown={(e) => null}
					>
					What if someone thinks a training scenario is real?
						<span class="arrow"
							><img
								width="18"
								height="18"
								src="https://img.icons8.com/ios/18/expand-arrow--v2.png"
								alt="expand-arrow--v2"
							/></span
						>
					</div>
					<div class="accordion-content">
						If someone falls for a training scenario thinking its real they will simply receive a notification and tips for future prevention. Plus, our 24/7 toll free live companion is always available to help if anyone gets confused.
					</div>
				</div>

				<div class="accordion-item">
					<div class="accordion-header">
						How quickly will we see results?
						<span class="arrow"
							><img
								width="18"
								height="18"
								src="https://img.icons8.com/ios/18/expand-arrow--v2.png"
								alt="expand-arrow--v2"
							/></span
						>
					</div>
					<div class="accordion-content">
						Most families notice improved awareness within the first week. Real confidence builds over 30 days of consistent practice.he 1500s.
					</div>
				</div>

				<div class="accordion-item">
					<div class="accordion-header">
						Is this really necessary for teenagers?
						<span class="arrow"
							><img
								width="18"
								height="18"
								src="https://img.icons8.com/ios/18/expand-arrow--v2.png"
								alt="expand-arrow--v2"
							/></span
						>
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
		padding: 8rem 0; /* adds horizontal spacing */
		width: 100%; /* full width up to max */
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
	#p-btn {
		background-color: rgba(255, 255, 255, 1);
		border: 1px solid rgba(39, 102, 220, 0.2);
		color: var(--blue-color);
		font-weight: 500;
		font-size: 18px;
	}
	.main-btn {
		font-weight: 700;
		font-size: 18px;
		margin: 25px 0 0 0;
	}
	.top-left h2, .top-left p ,.top-left h4{
		color: #ffffff;
	}
	h2 {
		color: #1e1d27;
		margin: 18px 0 14px 0;
	}
	p {
		font-size: 16px;
		color: var(--light-gray);
	}
	.main-content{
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
	.circle-1{
		position: absolute;
		top: 10%;
		right: -8%;
		z-index: 1;
	
	}
	.circle-2{
		position: absolute;
		bottom: 2%;
		left: -8%;
		z-index: 1;
	}


	.protection-section {
		background: linear-gradient(180deg, #e2f4fe 0%, rgba(173, 245, 254, 0.56) 100%);
	}
	.protection-content {
		display: flex;
		justify-content: center;
		
		gap: 30px;
	}
	.protection-left {
		width: 50%;
		position: relative;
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
	.protection-card {
		display: flex;
		align-items: center;
		gap: 10px;
		background-color: #ffffff;
		padding: 8px;
		border-radius: 12px;
	}
	.protection-card p {
		font-size: 14px;
		font-weight: 500;
		color: var(--light-gray);
	}
	.robo {
		position: absolute;
		top: -10%;
		left: -5.5%;
	}
	.family {
		position: absolute;
		top: 60%;
		right: 0;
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
		margin-bottom: 50px;
	}
	.step-p {
		width: 40%;
		text-align: center;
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
		padding-bottom: 100px;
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
		margin-top: 70px;
		grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
		align-items: center;
		row-gap: 12px;
		justify-content: center; /* 👈 This centers the grid items */
	}
	.arrows {
		display: flex;
		justify-content: center;
		gap: 22px;
		margin-top: 40px;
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
		display: flex;
		align-items: start;
		gap: 20px;
		width: 450px;
		padding: 2rem;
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
	}
	.p-bottom-3-right {
		display: flex;
	}
	.p-bottom-3-right {
		position: relative;
	}
	.p-3-img2 {
		position: absolute;
		bottom: 10%;
		left: -20%;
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
		padding: 0rem 2rem 4rem 2rem;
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
  background: linear-gradient(135deg, #0d355e 0%, #1a3f6b 100%);
  border: 0.93px solid #FFFFFF; /* updated border */
  border-radius: 10px;
  padding: 18px 22px;
  margin: 20px 0;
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
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(74, 158, 255, 0.08) 0%,
    rgba(74, 158, 255, 0.04) 100%
  );
  pointer-events: none;
  border-radius: inherit;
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
.btn{
	display: flex;
	align-items: center;
	gap: 10px;
}

	@media (max-width: 1200px) {
		.scam-cover .container {
			padding: 0 2rem 4rem 2rem;
		}
		.container {
			padding: 4rem 2rem; /* Adjusted padding for smaller screens */
		}
		.step-p {
			width: 60%;
		}

		.protection-left {
			width: 45%;
			margin-top: 40px;
			display: flex;
			align-items: center;
			justify-content: center;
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
		.protection-content-1{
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
			flex-direction: column-reverse;
			gap: 30px;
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

			display: flex;
			align-items: center;
			justify-content: center;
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
			width: 160%;
		}
	}

	@media (max-width: 475px) {
		.accordion-section .container {
			padding: 0rem 1rem 2rem 1rem !important;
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
	}

	@media (max-width: 375px) {
		.accordion-section .container {
			padding: 1rem 2rem !important;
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
			padding: 2rem 1rem; /* Adjusted padding for smaller screens */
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
	.timeline-line {
		position: absolute;
		top: -20%;
		left: 11%;
		width: 77.5%; /* fixed size to match gray line */
		transform: scaleX(0); /* start collapsed */
		transform-origin: left;
		height: 4px;
		background-color: #085edb;
		z-index: 1;
		transition: transform 0.8s ease-in-out;
	}

	.timeline-line-2 {
		position: absolute;
		top: -20%;
		left: 11%;
		width: 77.5%;
		height: 4px;
		background-color: #b9bfc7 !important;
		border-radius: 2px;
		z-index: 0;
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
	.step-number,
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

	/* .protection-section-2 .container{
		padding: 2rem 2rem 0rem 2rem;
	} */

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
	@media (max-width: 1024px) {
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
			grid-template-columns: repeat(2, 1fr);
			gap: 0;
			align-items: stretch; /* Let cards stretch */
			grid-auto-rows: 1fr; /* Equal height rows */
			row-gap: 20px; /* Space between rows */
			padding: 0 4rem;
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
			/* padding: 100px 70px 60px 100px; */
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
	}

	@media (max-width: 768px) {
		.protection-content {
			display: flex;
			flex-direction: column;
			gap: 6rem;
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
		border-bottom: 1px solid #ddd;
	}

	.accordion-header {
		cursor: pointer;
		font-weight: 600;
		padding: 16px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 18px;
		color: #333;
	}

	.accordion-content {
		padding: 0 16px 16px 16px;
		font-size: 14px;
		color: #555;
		display: none;
		transition: all 0.3s ease;
		font-weight: 500;
	}

	.accordion-item.open .accordion-content {
		display: block;
	}

	.arrow {
		transition: transform 0.3s ease;
	}

	.accordion-item.open .arrow {
		transform: rotate(180deg);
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
	.active .user-name , .active p , .active .user-role , .active .no-rating {
		color: #ffffff;
	}

	.right-arrow,
	.left-arrow {
		transform: rotate(180deg);
	}
	.a-para,
	.a-top span {
		font-weight: 600;
		color: #111111;
	}

	@media screen and (width: 540px) and (height: 720px) {
		.protection-content {
			display: flex;
			flex-direction: column;
			gap: 10rem;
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
		padding: 0 2rem 8rem 2rem;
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
	.main-sub , .solution-sub{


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
	.solution-body{
		display: flex;
		flex-direction: column;
		gap: 10px;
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
		color: #1e1d27;
		font-weight: 600;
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
		
		.alert-section .container {
			padding: 0rem 1rem 3rem 1rem;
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
		
		.alert-section .container {
			padding: 0rem 0.5rem 2rem 0.5rem;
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
	}
	
</style>
