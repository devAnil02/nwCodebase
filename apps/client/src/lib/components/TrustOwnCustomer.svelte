<script>
	import Wrapper from './Wrapper.svelte';
	import { onMount, onDestroy } from 'svelte';

	let currentIndex = 0;
	let visibleCount = 4;
	let autoplayInterval;

	const testimonials = [
		{
			name: 'Jospah',
			date: '2 months ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		},
		{
			name: 'Liam',
			date: '1 month ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		},
		{
			name: 'Emma',
			date: '3 weeks ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		},
		{
			name: 'Noah',
			date: '2 weeks ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		},
		{
			name: 'Olivia',
			date: '1 week ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		}
	];

	function updateVisibleCount() {
		visibleCount = window.innerWidth < 768 ? 1 : 4;
	}

	function nextSlide() {
		if (currentIndex < testimonials.length - visibleCount) {
			currentIndex += 1;
		} else {
			currentIndex = 0;
		}
	}

	function startAutoplay() {
		stopAutoplay();
		autoplayInterval = setInterval(nextSlide, 2500);
	}

	function stopAutoplay() {
		if (autoplayInterval) {
			clearInterval(autoplayInterval);
			autoplayInterval = null;
		}
	}

	onMount(() => {
		updateVisibleCount();
		window.addEventListener('resize', updateVisibleCount);
		startAutoplay();

		return () => {
			window.removeEventListener('resize', updateVisibleCount);
			stopAutoplay();
		};
	});

	onDestroy(() => {
		stopAutoplay();
	});
</script>

<div class="toc_container">
	<Wrapper>
		<section>
			<h1>Trust Own Customers</h1>
			<p>Why Trust Own Customers?</p>
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div class="slider-wrapper" on:mouseenter={stopAutoplay} on:mouseleave={startAutoplay}>
				<div
					class="slider"
					style="transform: translateX(-{(100 / visibleCount) *
						currentIndex}%); width: fit-content;"
				>
					{#each testimonials as t}
						<div class="card" style="flex: 0 0 calc((100% / {visibleCount}) - 20px); margin: 10px;">
							<div class="top">
								<img src="Google.svg" alt="Google" />
								<span class="stars"
									><img src="star.svg" alt="star" /><img src="star.svg" alt="star" /><img
										src="star.svg"
										alt="star"
									/><img src="star.svg" alt="star" /><img src="star.svg" alt="star" /></span
								>
								<span style="margin-left:auto;font-size:12px;color:gray">{t.date}</span>
							</div>
							<p>{t.text}</p>
							<h5>{t.name}</h5>
						</div>
					{/each}
				</div>

				<!-- <div class="nav">
          <button on:click={prevSlide} disabled={currentIndex === 0}>Prev</button>
          <button on:click={nextSlide} disabled={currentIndex >= testimonials.length - visibleCount}>Next</button>
        </div> -->
			</div>
		</section>
	</Wrapper>
</div>

<style>
	.toc_container {
		background-color: #f1f7ff;
		text-align: center;

		section:first-of-type {
			padding: clamp(2rem, 3.5vw, 3rem);

			h1 {
				font-size: clamp(28px, 3.5vw, 36px);
				color: var(--blue-color);
				font-weight: 500;
			}

			p {
				font-size: clamp(16px, 2vw, 18px);
			}
		}
	}

	@media only screen and (max-width: 767px) {
		h1 {
			font-size: var(--font-size-26) !important;
		}
		p {
			font-size: var(--font-size-14);
		}
		.card {
			flex: 0 0 calc(42% - 20px) !important;
		}
		.slider {
			transform: none !important;
		}
	}
	.slider-wrapper {
		max-width: 1400px;
		margin: auto;
		overflow: hidden;
		p {
			font-size: var(--font-size-14) !important;
			color: #111111;
		}
		h5 {
			font-size: var(--font-size-16);
			color: #111111;
			margin-top: 1.2rem;
		}
	}

	.slider {
		display: flex;
		transition: transform 0.5s ease;
		margin-top: 10px;
	}

	.card {
		padding: 20px;
		margin: 10px;
		background: white;
		border-radius: 16px;
		box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
		text-align: left;
	}

	.top {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 8px;
		img {
			width: 17px;
			height: 17px;
			margin-right: 2px;
		}
	}

	.stars {
		color: #fbc02d;
	}

	@media only screen and (min-width: 768px) and (max-width: 991px) {
		.card {
			flex: 0 0 calc(45% - 20px) !important;
		}
		.slider {
			transform: none !important;
		}
	}
</style>
