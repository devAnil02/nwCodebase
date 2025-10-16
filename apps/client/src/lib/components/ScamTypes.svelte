<script>
	import Wrapper from './Wrapper.svelte';
	import { onMount } from 'svelte';
	import { fetchData } from '../../utils/fetch';
	import { PUBLIC_SERVER_URL } from '$env/static/public';
	import { modalStore } from '../../stores/storeModal';

	let data = null;
	let error = null;
	let hoveredItem = null;

	let isMobile = false;
	let currentIndex = 0;
	let interval;
	let startX = 0;
	let endX = 0;
	let slidesPerView = 3;

	// Mobile swipe handlers
	function handleTouchStart(event) {
		startX = event.touches[0].clientX;
	}

	function handleTouchMove(event) {
		endX = event.touches[0].clientX;
	}

	function handleTouchEnd() {
		const deltaX = endX - startX;
		if (Math.abs(deltaX) > 50) {
			if (deltaX < 0 && currentIndex < data.scam_types.length - 1) {
				currentIndex += 1;
			} else if (deltaX > 0 && currentIndex > 0) {
				currentIndex -= 1;
			}
		}
	}

	// Responsiveness
	function checkIfMobile() {
		isMobile = window.innerWidth < 768;
		slidesPerView = isMobile ? 1 : 0;
	}

	// Autoplay
	// function startAutoPlay() {
	// 	stopAutoPlay();
	// 	if (isMobile && data?.scam_types?.length > 1) {
	// 		interval = setInterval(() => {
	// 			currentIndex = (currentIndex + 1) % data.scam_types.length;
	// 		}, 3000);
	// 	}
	// }

	function stopAutoPlay() {
		clearInterval(interval);
	}

	// Hover handling
	function handleMouseEnter(index) {
		hoveredItem = index;
		stopAutoPlay();
	}

	function handleMouseLeave() {
		hoveredItem = null;
		// startAutoPlay();
	}

	onMount(async () => {
		try {
			const result = await fetchData(
				'common-section?populate[service_offer][populate][features][populate]=*&populate[service_offer][populate][scam_types][populate]=*'
			);
			data = {
				...result.data.service_offer,
				features: result.data.service_offer?.features?.map((feature) => ({
					...feature,
					icon: feature.icon?.url ? `${PUBLIC_SERVER_URL}${feature.icon?.url}` : null
				}))
			};
		} catch (err) {
			error = err;
			console.error('Failed to fetch data:', err);
		}
		checkIfMobile();
		window.addEventListener('resize', checkIfMobile);
		// startAutoPlay();

		return () => {
			// stopAutoPlay();
			window.removeEventListener('resize', checkIfMobile);
		};
	});

	function handleClick(service) {
		if (service.label === 'Others') {
			modalStore.toggleModal();
		}
	}
</script>

<section class="scam-types">
	<Wrapper>
		{#if data}
			<h2 class="title center">{data.heading}</h2>
			<h4 class="para center font-400">{data.sub_heading}</h4>

			{#if isMobile}
				<div
					role="button"
					tabindex="0"
					class="slider-track"
					style={`transform: translateX(-${currentIndex * 100}%);`}
					on:touchstart={handleTouchStart}
					on:touchmove={handleTouchMove}
					on:touchend={handleTouchEnd}
					on:mouseenter={stopAutoPlay}
				>
					{#each data.scam_types as service, index}
						<div
							class="scam-item slide"
							style="flex: 0 0 100%;"
							role="button"
							tabindex="0"
							on:mouseenter={() => handleMouseEnter(index)}
							on:mouseleave={handleMouseLeave}
							on:click={() => handleClick(service)}
							on:keydown={(e) => (e.key === 'Enter' || e.key === ' ' ? null : null)}
						>
							{@html hoveredItem === index ? service.hover_svg : service.svg}
							<span>{service.label}</span>
							<p>{service.description}</p>
						</div>
					{/each}
				</div>

				<div class="pagination-dots">
					{#each data.scam_types as _, i}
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
			{:else}
				<div class="scam-grid">
					{#each data.scam_types as service, index}
						<div
							role="button"
							class="scam-item"
							tabindex="0"
							on:mouseenter={() => handleMouseEnter(index)}
							on:mouseleave={handleMouseLeave}
							on:click={() => handleClick(service)}
							on:keydown={(e) => (e.key === 'Enter' || e.key === ' ' ? null : null)}
						>
							{@html hoveredItem === index ? service.hover_svg : service.svg}
							<span>{service.label}</span>
							<p>{service.description}</p>
						</div>
					{/each}
				</div>
			{/if}

			<div class="scam-btn center">
				<button class="btn" on:click={() => window.location.href = '#plans'}>Get Protected Now</button>
			</div>
		{/if}
	</Wrapper>
</section>

<style>
	.scam-types {
		padding: 2.5rem 0;
	}
	.title {
		font-size: var(--font-size-40);
		color: var(--primary-color);
		margin-bottom: 1rem;
	}
	.para {
		color: var(--dark-color);
		font-size: var(--font-size-20);
	}
	.btn {
		background: #063361 !important;
		color: #fff;
	}

	/* Grid layout */
	.scam-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--padding-25);
		padding: calc(10px + 2vw) 0;
	}

	.scam-item {
		width: 100%;
		border-radius: 1rem;
		border: 1px solid #eeeeee;
		padding: 1.5rem 2.5rem;
		display: flex;
		flex-direction: column;
		text-align: start;
		gap: 0.5rem;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	.scam-item:hover {
		box-shadow: 0px 0px 15px rgba(8, 100, 228, 0.26);
	}
	.scam-item span {
		font-size: var(--font-size-24);
		font-weight: 500;
	}
	.scam-item p {
		font-size: var(--font-size-14);
		color: var(--dark-gray);
		line-height: 1.9rem;
	}

	/* Slider layout */
	.slider-track {
		display: flex;
		transition: transform 0.5s ease-in-out;
		width: 100%;
		margin-top: 1rem;
		/* overflow: hidden; */
	}
	.slide {
		box-sizing: border-box;
		overflow: hi;
		width: 100%;
	}

	.pagination-dots {
		display: flex;
		justify-content: center;
		gap: 8px;
		margin-top: 1rem;
		margin-bottom: 1rem;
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

	/* Responsive */
	@media (min-width: 768px) and (max-width: 1024px) {
		.scam-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
	@media only screen and (max-width: 767px) {
		.scam-types {
			padding: 0.5rem 0;
		}
		.title {
			font-size: var(--font-size-26);
			margin-bottom: 0.5rem;
		}
		.para {
			font-size: var(--font-size-14);
		}
		.scam-item {
			padding: 1rem;
		}
		.scam-item span {
			font-size: var(--font-size-14);
		}
		.btn {
			font-size: var(--font-size-18);
			padding: 0.7rem 1.5rem;
		}
	}
</style>
