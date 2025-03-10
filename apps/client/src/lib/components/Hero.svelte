<script>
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
				We <span class="text-blue">help you</span><br />
				to get your money back
			</h1>
			<p class="hero-subheading">Trusted by Millions</p>
			<button  style="letter-spacing: 1px;" class="btn btn-secondary btn-lg font-500">Report a Scam for free</button>

			<div class="trust-indicators">
				<div class="trust-badge google">
					<div class="badge-icon">G</div>
					<div class="badge-content">
						<div class="badge-title">{googleReviews.count} reviews</div>
						<div class="badge-rating">
							{googleReviews.rating} ★★★★★
						</div>
					</div>
				</div>

				<div class="trust-badge trustpilot">
					<div class="badge-icon">★</div>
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
			<img
				src="/images/hero.png"
				alt="Person using phone"
				class="hero-image"
			/>

			<div class="message-bubble federal">
				<div class="bubble-icon bg-black">
					<img src="processor.svg" alt="Federal agency" />
				</div>
				<div class="bubble-text">
					<strong>Free Report to</strong><br />
					Federal agency
				</div>
			</div>

			<div class="message-bubble ai">
				<div class="bubble-icon">🤖</div>
				<div class="bubble-text">
					<strong>AI-Powered Report</strong>
				</div>
			</div>

			<div class="message-bubble police">
				<div class="bubble-icon">🚓</div>
				<div class="bubble-text">
					<strong>Free Report</strong><br />
					to Police
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	/* Hero container */
	.hero-container {
		width: 100%;
		min-height: 70vh;
		background: var(--light-blue);
		
	}

	/* Hero content */
	.hero-content {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding:0 5%;
		
		margin: 0 auto;
		position: relative;
	}

	.hero-heading {
		font-size: 3.6rem;
		font-weight: 500;
		line-height: 1.1;
		margin-bottom: 1rem;
	}

	.hero-subheading {
		font-size: 2.3rem;
		font-weight: 300;
		margin-bottom: 2rem;
		color: var(--dark-color);
	}




	/* Trust indicators */
	.trust-indicators {
		display: flex;
		gap: 1rem;
		margin-top: 1rem;
	}

	.trust-badge {
		display: flex;
		align-items: center;
		background-color: white;
		border-radius: 2rem;
		padding: 0.5rem 1rem;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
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
		font-size: 0.8rem;
		color: #666;
	}

	.badge-rating {
		font-size: 0.9rem;
		font-weight: 600;
		color: #333;
	}

	/* Hero image section */
	.hero-image-container {
		position: relative;
		flex: 1;
		display: flex;
		justify-content: center;
		min-height: 500px;
	}

	.hero-image {
		max-height: 500px;
		object-fit: contain;
		position: relative;
		z-index: 1;
	}

	/* Message bubbles */
	.message-bubble {
		position: absolute;
		background-color: white;
		border-radius: 1rem;
		padding: 0.8rem;
		display: flex;
		align-items: center;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
		z-index: 2;
	}

	.bubble-icon {
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 0.5rem;
		font-size: 1.2rem;
	}

	.bubble-text {
		font-size: 0.9rem;
		line-height: 1.3;
	}

	.federal {
		top: 20%;
		right: 65%;
	}

	.ai {
		top: 45%;
		right: 10%;
	}

	.police {
		bottom: 25%;
		right: 20%;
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
		.navbar {
			flex-direction: column;
			gap: 1rem;
		}

		.nav-links,
		.nav-actions {
			width: 100%;
			justify-content: center;
		}

		.hero-heading {
			font-size: 2.5rem;
		}

		.hero-subheading {
			font-size: 1.5rem;
		}
	}

	@media (max-width: 480px) {
		.nav-links {
			flex-direction: column;
			gap: 0.5rem;
			align-items: center;
		}

		.nav-actions {
			flex-direction: column;
		}

		.hero-heading {
			font-size: 2rem;
		}

		.trust-indicators {
			flex-direction: column;
			align-items: center;
		}
	}
</style>
