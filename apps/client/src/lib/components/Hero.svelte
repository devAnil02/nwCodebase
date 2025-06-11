<script>
	import { generateStars } from '../../utils';
	import Star from './icon/Star.svelte';
	import TextAnimate from './ui/TextAnimate.svelte';
	// You can replace these with your actual data

	const { hero } = $props();
</script>

<!-- slide
: 
banner_image
: 
"http://admin.unscammed.com/uploads/42488ec9d40c15373ce8a15984261dd603ecd084_3017208c41.jpg"
banner_labels
: 
(4) [{…}, {…}, {…}, {…}]
description
: 
"Let Ai handle the paperwork while you take back control.\nWe send your report where it actually matters"
heading
: 
"Not Just Smart AI."
id
: 
2
sub_heading
: 
" Smart Justice " -->

<!-- <div class="hero-slide">
	<img src={hero.slide.banner_image} alt="hero"  class="slide-bg"/>
	<div class="bar-banner">
		<p>{hero.slide.banner_labels[0].top_label}</p>
	</div>
	<div class="bar-banner">
		<p>{hero.slide.banner_labels[1].top_label}</p>
	</div>

	<div class="bar-banner">
		<p>{hero.slide.banner_labels[2].top_label}</p>
	</div>
	<div class="bar-banner">
		<p>{hero.slide.banner_labels[3].top_label}</p>
	</div>
</div> -->

<div class="hero-container">
	<div class="hero-content wrapper">
		<div class="hero-text">
			<h1 class="hero-heading text-black">
				<div style="gap: .8rem;" class="flex align-center">
					We <span style="width: 100%;" class="text-blue">
						<TextAnimate
							texts={hero.animation_words?.split(',') || ['Undo Scams', 'reports', 'help you']}
						/>
					</span>
				</div>
				to get your money back
			</h1>
			<p class="hero-subheading">{hero.sub_heading}</p>
			<button style="letter-spacing: 1px;" class="btn btn-arrow btn-secondary btn-lg font-500"
				>Report a Scam for free</button
			>

			<div class="trust-indicators">
				<!-- 
				ratings
: 
Array(2)
0
: 
{id: 29, platform: 'Google', reviews_count: '25000', rating_count: 4.9}
1
: 
{id: 30, platform: 'Trustpilot', reviews_count: null, rating_count: 4.6} -->

				{#each hero.ratings as rating}
					{#if rating.platform === 'Google'}
						<div class="trust-badge google">
							<div class="badge-icon">
								<img src="/images/Google.png" alt="Google" />
							</div>
							<div class="badge-content">
								<div class="badge-title">{rating.reviews_count} reviews</div>
								<div class="badge-rating">
									{rating.rating_count}
									<div class="stars">
										{#each Array(5) as _, i}
											<Star
												id={i}
												fill={rating.rating_count > i
													? 1
													: rating.rating_count === i + 0.5
														? 0.5
														: 0}
												filledColor="#f1a10c"
												emptyColor="#ddd"
												size="1.2em"
											/>
										{/each}
									</div>
								</div>
							</div>
						</div>
					{:else}
						<div class="trust-badge trustpilot">
							<div class="badge-icon">
								<img src="/images/Star.png" alt="Google" />
							</div>
							<div class="badge-content">
								<div class="badge-title">
									{rating.reviews_count ? `${rating.reviews_count} reviews` : rating.platform}
								</div>
								<div class="badge-rating">
									{rating.rating_count}
									<div class="stars">
										{#each Array(5) as _, i}
											<Star
												fill={Math.max(0, Math.min(1, +rating.rating_count - i)).toFixed(1)}
												filledColor="#00b67a"
												emptyColor="#ddd"
												size="1.2em"
											></Star>
										{/each}
									</div>
								</div>
							</div>
						</div>
					{/if}
				{/each}
			</div>
		</div>

		<div class="hero-image-container">
			<img src="/images/hero.png" alt="Person using phone" class="hero-image" />
			<div class="message-bubble ai">
				<img src={hero.banner_labels[0].icon} alt="Federal agency" />
				<div class="bubble-text">
					{hero.banner_labels[0].top_label}
					<br />
					{hero.banner_labels[0].bottom_label}
				</div>
			</div>

			<div class="message-bubble powered">
				<img src={hero.banner_labels[1].icon} alt="Federal agency" />
				<div class="bubble-text">
					{hero.banner_labels[1].top_label} <br />
					{hero.banner_labels[1].bottom_label}
				</div>
			</div>

			<div class="message-bubble federal">
				<div class="bubble-icon">
					<img src={hero.banner_labels[2].icon} alt="Federal agency" />
				</div>
				<div class="bubble-text">
					{hero.banner_labels[2].top_label} <br />
					{hero.banner_labels[2].bottom_label}
				</div>
			</div>

			<div class="message-bubble police">
				<div class="bubble-icon">
					<img src={hero.banner_labels[3].icon} alt="Federal agency" />
				</div>
				<div class="bubble-text">
					{hero.banner_labels[3].top_label}
					<br />
					{hero.banner_labels[3].bottom_label}
				</div>
			</div>
		</div>
	</div>
</div>
<section class="bar-banner">
	<div class="wrapper">
		<p>FTC Returned $350 Million to Consumers who were scammed in 2024</p>
	</div>
</section>

<style>
	/* Hero container */
	.hero-container {
		width: 100%;
		min-height: 60vh;
		max-height: 80vh;
		background: var(--light-blue);
		padding-top: 2rem;
		display: flex;

		width: 100%;
		align-items: end;
	}

	/* Hero content */
	.hero-content {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 5%;

		margin: 0 auto;
		position: relative;
	}

	.hero-heading {
		font-size: 3.63rem;
		font-weight: 500;
		line-height: 1.1;
		margin-bottom: 1rem;
	}

	.hero-subheading {
		font-size: 2.38rem;
		font-weight: 300;
		margin-bottom: 1.44rem;
		color: var(--dark-color);
	}
	.btn-arrow:hover {
		padding-right: 3.5rem;
	}

	.btn-arrow::after {
		content: '→';
		font-weight: bold;
		position: absolute;
		right: 1rem;
		opacity: 0;
		transform: translateX(-10px);
		transition: all 0.3s ease;
	}

	.btn-arrow:hover::after {
		opacity: 1;
		transform: translateX(0);
	}

	/* Trust indicators */
	.trust-indicators {
		display: flex;
		gap: 0.5rem;
		margin-top: 1rem;
	}

	.trust-badge {
		display: flex;
		align-items: center;
		background-color: white;
		border-radius: 2rem;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
		border: 1px solid #707070;
	}

	.badge-icon {
		width: 24px;
		height: 24px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 0.5rem;
		font-weight: bold;
	}

	.google .badge-icon {
		color: #4285f4;
	}

	.trustpilot .badge-icon {
		color: #00b67a;
	}

	.badge-title {
		font-size: 0.875rem;
		font-weight: 500;
		font-family: 'DM Sans', sans-serif;
		color: #646464;
	}

	.badge-rating {
		font-size: 1rem;
		font-weight: 600;
		color: #333;
		display: flex;
		gap: 0.2rem;
	}

	.google {
		.badge-rating {
			color: #f1a10c;
		}
	}

	.trustpilot {
		.badge-rating {
			color: #00b67a;
		}
	}
	/* Hero image section */
	.hero-image-container {
		position: relative;
		flex: 1;
		display: flex;
		justify-content: center;
		min-height: 500px;
	}

	.hero-image-container::after {
		position: absolute;
		content: '';
		border-radius: 50%;
		background-color: #b1d3f333;
		height: 100%;
		aspect-ratio: 1;
		z-index: -1;
		top: 65%;
		left: 55%;
		transform: translate(-50%, -50%);
	}

	.hero-image {
		max-height: 650px;
		object-fit: contain;
		position: relative;
		z-index: 1;
	}

	/* Message bubbles */
	.message-bubble {
		/* max-width: 237px; */
		position: absolute;
		background-color: white;
		border-radius: 1.2rem;
		padding: 0.88rem 2rem 0.88rem 1rem;
		line-height: 1.5rem;
		display: flex;
		gap: 0.5rem 1.06rem;
		align-items: center;
		/* box-shadow: 0px 0px 22px 0px #0864e445; */
		/* box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08); */
		z-index: 2;
		box-shadow: 0px 0px 22px 0px rgba(8, 100, 228, 0.27);
	}

	.bubble-icon {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.2rem;
		border-radius: 50%;
		aspect-ratio: 1;
		img {
			width: 27px;
			height: 27px;
		}
	}

	.bubble-text {
		font-size: var(--font-size-20);
		line-height: 1.3;
		font-weight: 550;
	}

	.federal {
		top: 63%;
		left: -5%;
		.bubble-icon {
			background-color: #e96f71;
		}
	}

	.ai {
		top: 15%;
		left: 2%;
		padding: 0.85rem 1.69rem;
		/* .bubble-icon {
			background-color: transparent;
			width:auto;
			height: auto;
		} */
	}
	.powered {
		top: 33%;
		right: -7%;
		padding-inline: 1.5rem;
	}

	.police {
		bottom: 20%;
		right: 0%;
		gap: 0.69rem;
		.bubble-icon {
			background-color: #6fe9b4;
		}
	}

	/* count container */
	/* 
	.count-container {
		width: 100%;
		padding-block: 0.8rem;
	}
	.count-card {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: #fff;

		span {
			font-size: 1.4rem;
			font-weight: 500;
		}
	}
	.count-card h3 {
		font-size: 4rem;
		font-weight: 600;
	} */

	.bar-banner {
		background-color: var(--primary-color);
		text-align: center;
		/* padding-block: 1.5rem; */
		p {
			font-size: var(--font-size-32);
			color: #fff;
			margin: 0;
		}
	}

	.stars {
		display: inline-flex;
		gap: 2px;
		align-items: center;
	}

	/* Responsive styles */
	@media (max-width: 1024px) {
		.hero-content {
			flex-direction: column;
			text-align: center;
		}

		.hero-text {
			margin-bottom: 2rem;
		}

		.trust-indicators {
			justify-content: center;
		}

		/* .message-bubble {
			display: none;
		} */
		.bar-banner {
			p {
				font-size: var(--font-size-18);
				color: #fff;
				margin: 0;
			}
		}
	}

	@media (max-width: 768px) {
		.hero-heading {
			font-size: 2.5rem;
		}
		.badge-icon {
			margin-right: 0;
		}
		.hero-subheading {
			font-size: 1.13rem;
			margin-bottom: 0.8rem;
			margin-top: 0.2rem;
		}
		/* .count-container {
			padding: 0.5rem 0;
			div {
				h3 {
					font-size: 1.8rem;
				}
				span {
					font-size: 0.95rem !important;
				}
				.count-card {
					width: fit-content;
				}
			}
		} */
	}
	@media (max-width: 568px) {
		.ai {
			left: -53% !important;
		}
		.message-bubble img {
			width: 19px;
		}
		.message-bubble.federal {
			right: auto !important;
			width: 57% !important;
		}
		.btn-lg {
			font-size: 1rem !important;
			padding: 0.8rem 1.6rem !important;
		}
		.badge-title,
		.badge-rating {
			font-size: 0.9rem !important;
		}
		.trust-badge {
			padding: 0.5rem 0.6rem !important;
		}
		.bubble-text {
			font-size: 0.7rem;
		}
		.badge-icon {
			width: 34px !important;
			height: 31px !important;
		}
		/* .count-container {
			padding: 0.5rem 0;
			div {
				display: grid;
				grid-template-columns: repeat(2, 1fr);
				gap: 0.5rem;
				h3 {
					font-size: 1.5rem;
				}
				span {
					font-size: 0.9rem !important;
				}
				.count-card {
					display: flex;
					flex-direction: column;
					align-items: start;
					width: 100%;
					max-width: 100%;
					min-width: 100%;
				}
			}
		} */
	}

	@media (max-width: 991px) {
		.hero-container {
			min-height: fit-content;
		}
		.bubble-text {
			font-size: 0.89rem;
		}
		.bubble-icon {
			width: 21px;
			height: 21px;
		}
		.bubble-icon img {
			width: 13px;
			height: 13px;
		}
		.trust-badge {
			gap: 0;
			padding: 0.06rem 0.44rem 0.06rem 0;
			text-align: start;
		}
		.hero-heading {
			font-size: 1.56rem;
			line-height: 0;
		}
		.hero-heading span {
			font-size: 1.6rem;
			line-height: 2.7;
			width: 56% !important;
			text-align: start;
		}
		.trust-indicators {
			margin-top: 0.56rem;
			gap: 0.38rem;
		}
		.btn-lg {
			height: fit-content;
			font-size: 0.94rem;
			letter-spacing: 0 !important;
			font-weight: 600;
			padding: 0.5rem 1.6rem;
		}
		h1 div {
			justify-content: center;
			gap: 0.2rem !important;
		}
		.badge-title,
		.badge-rating {
			font-size: 0.59rem;
		}
		.badge-icon img {
			width: 16px;
			height: 16px;
		}
		.hero-image {
			max-height: 270px;
		}
		.hero-image-container {
			position: relative;
			flex: 1;
			display: flex;
			justify-content: center;
			min-height: fit-content;
		}
		.message-bubble {
			border-radius: 0.5rem;
			padding: 0.31rem 0.7rem 0.31rem 0.31rem;
			gap: 0.31rem;
			text-align: left;
		}
		.federal {
			top: 43.5%;
			right: 73%;
			width: 59% !important;
			.bubble-text {
				width: 76%;
			}
		}
		.police {
			bottom: 21%;
			right: -35%;
			gap: 0.69rem;
		}
		.ai {
			top: 28% !important;
			right: -31%;
		}
		/* .count-card span {
			font-size: 0.75rem;
			font-weight: 500;
		}
		.count-card h3 {
			font-size: 2.19rem;
		} */
		.wrapper {
			gap: 1.38rem;
			/* overflow-x: scroll; */
			padding-left: 1.38rem;
		}
		/* .count-card {
			width: 191px;
			max-width: 192px;
			min-width: 136px;
		} */
		.wrapper::-webkit-scrollbar {
			display: none;
		}
	}

	@media only screen and (max-width: 1024px) {
		.ai {
			top: 17%;
			left: -29%;
			right: auto;
		}
		.powered {
			right: -50%;
		}
		.federal {
			top: 62.5%;
			left: -41%;
			text-align: left;
		}
		.police {
			bottom: 21%;
			right: -40%;
		}
	}

	@media only screen and (min-width: 1025px) and (max-width: 1300px) {
		.hero-heading {
			font-size: 2.63rem;
			margin-bottom: 1rem;
		}
		.hero-subheading {
			font-size: 1.5rem;
		}
		.hero-image {
			max-height: 506px;
		}
		.bubble-text {
			font-size: var(--font-size-14);
		}
	}
	@media only screen and (min-width: 1500px) and (max-width: 1600px) {
		.bubble-text {
			font-size: var(--font-size-16);
		}
	}
	@media only screen and (min-width: 1300px) and (max-width: 1499px) {
		.bubble-text {
			font-size: var(--font-size-14);
		}
	}
</style>
