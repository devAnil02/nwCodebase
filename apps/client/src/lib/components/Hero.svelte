<script>
	import TextAnimate from './ui/TextAnimate.svelte';
	// You can replace these with your actual data
	const googleReviews = {
		count: '25,000+',
		rating: '4.9'
	};

	const trustPilot = {
		rating: '4.6'
	};
</script>

<div class="hero-container">
	<div class="hero-content wrapper">
		<div class="hero-text">
			<h1 class="hero-heading text-black">
				<div style="gap: .8rem;" class="flex align-center">
					We <span style="width: 100%;" class="text-blue">
						<TextAnimate texts={['Undo Scams', 'reports', 'help you']} />
					</span>
				</div>
				to get your money back
			</h1>
			<p class="hero-subheading">Trusted by Millions</p>
			<button style="letter-spacing: 1px;" class="btn btn-arrow btn-secondary btn-lg font-500"
				>Report a Scam for free</button
			>

			<div class="trust-indicators">
				<div class="trust-badge google">
					<div class="badge-icon">
						<img src="/images/Google.png" alt="Google" />
					</div>
					<div class="badge-content">
						<div class="badge-title">{googleReviews.count} reviews</div>
						<div class="badge-rating">
							{googleReviews.rating} ★★★★★
						</div>
					</div>
				</div>

				<div class="trust-badge trustpilot">
					<div class="badge-icon">
						<img src="/images/Star.png" alt="Google" />
					</div>
					<div class="badge-content">
						<div class="badge-title">TrustPilot</div>
						<div class="badge-rating">
							{trustPilot.rating} ★★★★☆
						</div>
					</div>
				</div>
			</div>
		</div>

		<div class="hero-image-container">
			<img src="/images/hero.png" alt="Person using phone" class="hero-image" />

			<div class="message-bubble federal">
				<div class="bubble-icon">
					<img src="processor.svg" alt="Federal agency" />
				</div>
				<div class="bubble-text">AI Powered Report</div>
			</div>

			<div class="message-bubble ai">
				<div class="bubble-icon">
					<img src="document.svg" alt="Federal agency" />
				</div>
				<div class="bubble-text">
					Free Report to <br /> Federal agency
				</div>
			</div>

			<div class="message-bubble police">
				<div class="bubble-icon">
					<img src="siren.svg" alt="Federal agency" />
				</div>
				<div class="bubble-text">
					<span>Free Report</span><br />
					to Police
				</div>
			</div>
		</div>
	</div>
</div>
<section class="bg-blue count-container">
	<div class="wrapper flex align-center justify-between">
		<div class="count-card">
			<h3>15+</h3>
			<span>Years of <br /> Innovation</span>
		</div>
		<div class="count-card">
			<h3>15+</h3>
			<span>Years of <br /> Innovation</span>
		</div>
		<div class="count-card">
			<h3>#1</h3>
			<span>World's No.1 <br />Automated Scam Reporting</span>
		</div>
		<div class="count-card">
			<h3>#1</h3>
			<span>World's No.1 <br />Automated Scam Reporting</span>
		</div>
	</div>
</section>

<style>
	/* Hero container */
	.hero-container {
		width: 100%;
		min-height: 60vh;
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
		margin-top: 3rem;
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
		position: absolute;
		background-color: white;
		border-radius: 1.5rem;
		padding: 0.88rem;
		display: flex;
		gap: 0.5rem 1.06rem;
		align-items: center;
		/* box-shadow: 0px 0px 22px 0px #0864e445; */
		/* box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08); */
		z-index: 2;
	}

	.bubble-icon {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.2rem;
		border-radius: 50%;
		img {
			width: 27px;
			height: 27px;
		}
	}

	.bubble-text {
		font-size: var(--font-size-20);
		line-height: 1.3;
		font-weight: 600;
	}

	.federal {
		top: 51.5%;
		right: 61%;
		.bubble-icon {
			background-color: #e96f71;
		}
	}

	.ai {
		top: 33%;
		right: -1%;
		padding: 1.3rem 1.69rem;
		.bubble-icon {
			background-color: #b86fe9;
		}
	}

	.police {
		bottom: 20%;
		right: 1%;
		gap: 0.69rem;
		.bubble-icon {
			background-color: #6fe9b4;
		}
	}

	/* count container */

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

		.message-bubble {
			display: none;
		}
	}

	@media (max-width: 768px) {
		.hero-heading {
			font-size: 2.5rem;
		}

		.hero-subheading {
			font-size: 1.5rem;
		}
	}

	@media (max-width: 480px) {
		.hero-heading {
			font-size: 2rem;
		}

		.trust-indicators {
			flex-direction: column;
			align-items: center;
		}
	}
</style>
