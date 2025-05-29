<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';

	// Component props (could be added if needed)
	export let freeFeatures = [
		'Scam assessment & case evaluation',
		'Guidance on reporting to authorities\n(FBI, FTC, banks, etc.)',
		'Email & chat support (response\nwithin 48 hours)',
		'No credit card required',
		'Fraud prevention tips'
	];

	export let premiumFeatures = [
		'Same as Free Plan',
		'Claim Insurance',
		'Personalized scam recovery strategy',
		'Deep investigation (tracking\nscammers, crypto forensics if\napplicable)',
		'Active follow-up with financial\ninstitutions & law enforcement',
		'Aggressive fund recovery efforts'
	];
</script>

<div class="plans-container">
	<img src="plans-bg.svg" class="plans-bg" alt="plans">
	<Wrapper>
		<h1 class="title center">Our Plans</h1>
		<h4 class="para center font-weight-normal">Our progress will help you to get out</h4>

		<div class="plans">
			<div class="images-illustration">
				<!-- <h3>Sponser By California</h3>
				<h4>Trusted by millions</h4> -->
				<img src="our-plans.svg" alt="our plans" class="men" />
			</div>

			<div class="pricing-container">
				<!-- Premium Plan Container -->
				<div class="premium-container">
					<!-- Premium Plan Card -->
					<div class="premium-plan-card">
						<div class="premium-price">
							$99<span class="per-month">/month</span>
						</div>

						<button class="select-button premium-select-button">
							Select Plan <svg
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

						<div class="features-list">
							{#each premiumFeatures as feature}
								<div class="feature-item">
									<img src="/tickwhite.svg" alt="tick" />

									<span class="feature-text">{feature}</span>
									<!-- <span class="feature-text">{@html feature.replace(/\n/g, '<br>')}</span> -->
								</div>
							{/each}
						</div>
					</div>

					<!-- Best Plan Sidebar -->
					<div class="best-plan-sidebar">
						<div class="best-plan-text">Best Plan</div>
					</div>
				</div>
				<!-- Free Plan Card -->
				<div class="free-plan-card">
					<h2 class="free-plan-title">Free Plan</h2>

					<button class="select-button free-select-button">
						Select Plan <svg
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

					<div class="features-list">
						{#each freeFeatures as feature}
							<div class="feature-item">
								<img src="/bluetick.svg" alt="tick" />
								<!-- <span class="feature-text">{@html feature.replace(/\n/g, '<br>')}</span> -->
								<span class="feature-text">{feature}</span>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</Wrapper>
</div>

<style>
	.plans {
		display: flex;
		justify-content: center;
		align-items: center;
		padding-bottom: 15px;
		/* h4 {
			margin-bottom: calc(var(--padding-20) * 2);
			font-weight: 400;
		}
		h3 {
			padding-top: 32px;
		} */
		.images-illustration {
			position: relative;
			min-width: clamp(477px, 5vw, 480px);
		}

		.pricing-container {
			display: flex;
			justify-content: center;
			align-items: center;
			
		}

		/* Free Plan Card */
		.free-plan-card {
			background-color: white;
			border-radius: 0 24px 24px 0;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			padding: 36px 36px 47px;
			width: 35%;
			display: flex;
			flex-direction: column;
		}

		.free-plan-title {
			font-weight: 600;
			margin-bottom: 32px;
			line-height: 1;
			color: #0864e4;
		}

		/* Premium Plan Container */
		.premium-container {
			display: flex;
			flex: 1;
		}

		.premium-plan-card {
			background-color: var(--primary-color); /* Dark blue */
			color: white;
			border-top-left-radius: 24px;
			border-bottom-left-radius: 24px;
			padding: 65px 36px 58px;
			flex: 1;
		}

		.premium-price {
			font-size: 40px;
			font-weight: 700;
			margin-bottom: 24px;
			line-height: 1;
		}

		.per-month {
			font-size: 20px;
			font-weight: normal;
		}

		/* Best Plan Sidebar */
		.best-plan-sidebar {
			background-color: var(--blue-color); /* Bright blue */
			color: white;
			border-top-right-radius: 24px;
			border-bottom-right-radius: 24px;
			width: 64px;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			padding: 25px 0;
		}

		.best-plan-text {
			transform: rotate(90deg);
			white-space: nowrap;
			font-size: 24px;
			font-weight: 400;
			letter-spacing: 0.05em;
		}

		/* Buttons */
		.select-button {
			border: 2px solid;
			border-radius: 9999px;
			padding: 12px;
			font-size: 20px;
			font-weight: 600;
			margin-bottom: 35px;
			width: 100%;
			cursor: pointer;
			background: none;
			text-align: center;
			overflow: hidden;

			display: flex;
			justify-content: center;
			position: relative;
			transition: background-color 1s;
			svg {
				margin-left: 8px;
				opacity: 0;
				position: absolute;
				right: -30px;
				transition:
					background-color 0.3s,
					right 0.5s,
					opacity 0.5s;
			}
		}

		.select-button:hover {
			background-color: #0182fe;

			color: white;
			border-color: white;
			svg {
				opacity: 1;
				right: calc(25% - 15px);
			}
		}

		.premium-select-button:hover {
			background-color: #0182fe;
			border-color: var(--primary-color);
			svg {
				opacity: 1;
				right: calc(25% - 15px);
			}
		}

		.free-select-button {
			border-color: black;
			color: black;
		}

		.premium-select-button {
			border-color: white;
			color: white;
		}

		/* Features List */
		.features-list {
			display: flex;
			flex-direction: column;
			gap: 18px;
		}

		.feature-item {
			display: flex;
			align-items:baseline;
		}

		.feature-text {
			margin-left: 12px;
			font-weight: 300;
			line-height: 1.4;
		}
	}
	.men {
		object-fit: contain;
		margin-top: 0;
		display: block;
		position: relative !important;
		bottom: 0 !important;
	}
	svg path {
		fill: transparent;
	}
	@media only screen and (max-width: 767px) {
		h1 {
			font-size: var(--font-size-26);
		}
		h4 {
			font-size: var(--font-size-14);
		}
		.images-illustration {
			max-width: 80vw;
		}
		.plans {
			flex-wrap: wrap;
		}
		/* h3 {
			padding-top: 0 !important;
			text-align: center;
			font-size: var(--font-size-26) !important;
		}
		h4 {
			font-size: var(--font-size-18);
			text-align: center;
		} */
		svg {
			width: 8.25rem !important;
		}
		.pricing-container {
			justify-content: flex-start !important;
			align-items: flex-start !important;
			overflow-x: scroll;
			flex-wrap: nowrap;
			background: #fff;
			border-radius: 1rem;
			margin-top: 2.68rem;
			margin-bottom: -80px;
			z-index: 2;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			.free-plan-card {
				padding: 2rem 0.33rem 2rem 1.44rem;
				width: 70%;
				box-shadow: none;
			}
			.premium-price,
			.free-plan-title {
				font-size: 1.5rem;
				margin-bottom: 20px;
			}
			.premium-plan-card {
				padding: 2rem 0.33rem 2rem 1.44rem;
				width: 70%;
				box-shadow: none;
			}
			.premium-container {
				flex: 1;
			}
			.premium-plan-card {
				padding: 2rem 0.33rem 2rem 1.44rem;
				width: 70%;
				border-radius: 1rem;
				box-shadow: none;
			}
			.select-button,
			.free-select-button {
				padding: 0.5rem 0;
				font-size: 0.9rem;
			}
			.feature-text {
				font-size: 0.9rem;
			}
			.best-plan-sidebar {
				display: none;
			}
		}
		.men {
			max-width: 80vw;
			margin: auto;
		}
		h2 {
			font-size: var(--font-size-40);
			margin-bottom: 0.54rem;
		}
		.features-list {
			gap: 0.44rem !important;
			width: 65vw;
		}
		.feature-text {
			font-size: var(--font-size-14);
		}
		.feature-item img {
			width: 10px;
			padding-top: 5px;
		}
		.select-button {
			margin-bottom: 0.77rem !important;
		}
		.plans-container {
			background-color: #e8f1ff !important;
			margin-bottom: 6rem;
			position: relative;
		}
		.pricing-container {
			display: flex;
			flex-direction: column;
			.feature-text {
				width: 100%;
			}
		}
		.premium-container {
			height: inherit;
		}

		
	}

	@media only screen and (min-width: 991px) and (max-width: 1100px) {
		.plans {
			flex-wrap: wrap;
			justify-content: center;
			padding-bottom: 20px;
			.images-illustration {
				text-align: center;
			}
		}
	}

	
	@media only screen and (min-width: 700px) and (max-width: 1180px) {
		.plans {
			flex-wrap: wrap;
			.free-plan-card {
				width: 40%;
			}
			.premium-price,
			.free-plan-title {
				font-size: 30px;
			}
			.premium-plan-card {
				width: 60%;
			}
			.premium-container {
				flex: 1;
			}
			.premium-plan-card {
				padding: 36px 20px 47px;
			}
			.free-plan-card {
				padding: 36px 20px 47px;
			}
			.select-button,
			.free-select-button {
				padding: 0.5rem 0;
				font-size: 1rem;
			}
			.feature-text {
				font-size: 0.9rem;
			}
		}
		.images-illustration {
			text-align: center;
			.men {
				width: 49.5%;
				margin: 0 auto !important;
			}
		}
		.pricing-container {
			margin-block: 36px;
		}
	}

	@media only screen and (min-width: 1180px) and (max-width: 1500px) {
		.free-plan-card,
		.premium-plan-card {
			padding: 36px 20px 47px !important;
		}
	}
	@media only screen and (min-width: 1400px) and (max-width: 1499px) {
		.free-plan-card,
		.premium-plan-card {
			padding: 36px 20px 47px !important;
		}
	}

	@media only screen and (min-width: 1300px) {
		.men {
			width: 100%;
			margin-left: 0px;
			margin-bottom: 0px;
		}
	}
	@media only screen and (min-width: 1170px) and (max-width: 1300px) {
		.men {
			width: 95%;
		}
	}

	.plans-container {
		background-color: #e8f1ff !important;
		position:relative;
	}
	.plans-bg {
				position: absolute;
				z-index: -1;
			}
</style>
