<script>
	import Wrapper from './Wrapper.svelte';
	import { onMount, tick } from 'svelte';

	let sliderContainer;
	let interval;
	let currentIndex = 0;

	const testimonials = [
		{
			id: 1,
			name: 'Jospah',
			date: '2 months ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		},
		{
			id: 2,
			name: 'Liam',
			date: '1 month ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days.'
		},
		{
			id: 3,
			name: 'Emma',
			date: '3 weeks ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat.'
		},
		{
			id: 4,
			name: 'Noah',
			date: '2 weeks ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort.'
		},
		{
			id: 5,
			name: 'Olivia',
			date: '1 week ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more.'
		},
		{
			id: 6,
			name: 'Emma',
			date: '3 weeks ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort. It looked professional, had great reviews  and even had a customer support chat. They asked me to deposit a small amount first, and I saw ‘profits’ in my account within days. Excited, I invested more. They asked me to deposit a small amount first'
		},
		{
			id: 7,
			name: 'Emma',
			date: '3 weeks ago',
			text: 'I came across an online investment platform that promised guaranteed high returns with minimal effort.'
		}
	];
</script>

<section class="toc_container">
	<Wrapper>
		<section>
			<h1>Trust Own Customers</h1>
			<p>Why Trust Own Customers?</p>
			<div class="carousel-wrapper">
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div class="carousel-track" style="transform: translateX(0);">
					{#each testimonials as t (t.id + Math.random())}
						<div class="slide">
							<div class="card">
								<div class="top">
									<img src="Google.svg" alt="Google" />
									<span class="stars">
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
										<img src="star.svg" alt="star" />
									</span>
									<span style="margin-left:auto;font-size:12px;color:gray">{t.date}</span>
								</div>
								<p>{t.text}</p>
								<h5>{t.name}</h5>
							</div>
						</div>
					{/each}
				</div>
			</div>
		</section>
	</Wrapper>
</section>

<style>
	.toc_container {
		background-color: #f1f7ff;
		text-align: center;
	}
	.toc_container section:first-of-type {
		padding: clamp(2rem, 3.5vw, 3rem);
	}
	.toc_container h1 {
		font-size: clamp(28px, 3.5vw, 36px);
		color: var(--blue-color);
		font-weight: 500;
	}
	.toc_container p {
		font-size: clamp(16px, 2vw, 18px);
	}

	.carousel-wrapper {
		width: 100%;
		overflow: hidden;
	}
	.carousel-track {
		column-count: 3;
		column-gap: 1em;
		padding: 1em;
	}

	.slide {
		display: inline-block;
		width: 100%;
		box-sizing: border-box;
		break-inside: avoid;
		margin-top: 1rem;
	}

	.card {
		padding: 20px;
		background: white;
		border-radius: 16px;
		box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
		text-align: left;
	}
	.top {
		display: flex;
		gap: 10px;
		margin-bottom: 8px;
	}
	.top img {
		width: 17px;
		height: 17px;
		margin-right: 2px;
	}
	.stars {
		color: #fbc02d;
	}
	.card p {
		font-size: var(--font-size-14) !important;
		color: #111111;
	}
	.card h5 {
		font-size: var(--font-size-16);
		color: #111111;
		margin-top: 1.2rem;
	}

	@media only screen and (max-width: 767px) {
		h1 {
			font-size: var(--font-size-26) !important;
		}
		p {
			font-size: var(--font-size-14);
		}

		.carousel-track {
			column-count: 1;
			padding: 0;
		}
	}
	@media (min-width: 768px) and (max-width: 1024px) {
		.carousel-track {
			column-count: 2;
		}
	}
</style>
