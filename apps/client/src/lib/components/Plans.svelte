<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	export let message1 = 'Transaction reversed: $25000 have been returned to your account. ';
	export let message2 = 'Dear customer your problem has been resolved.';
	export let message3 = 'We record your report for the future ';

	let estimatedHeight1 = 100;

	$: estimatedHeight1 = Math.max(100, 5 + Math.ceil(message1.length / 20) * 24);

	$: svgMarkup = `
    <svg
      width="200"
      height="${estimatedHeight1}"
      viewBox="0 0 200 ${estimatedHeight1}"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 1V${estimatedHeight1 - 25}H14.1V${estimatedHeight1 - 2}L36.7 ${estimatedHeight1 - 25}H216.5V1H1Z"
        fill="black"
      />
      <path
        d="M1 1L1.4 ${(estimatedHeight1 - 25) / 2}C1.5 ${(estimatedHeight1 - 25) * 0.67} 1.5 ${(estimatedHeight1 - 25) * 0.83} 1.5 ${estimatedHeight1 - 25}L1 ${estimatedHeight1 - 25 - 0.5}H14.1H14.6V${estimatedHeight1 - 25}V${estimatedHeight1 - 2}L13.6 ${estimatedHeight1 - 2 - 0.3}L36.2 ${estimatedHeight1 - 25 - 0.5}L36.3 ${estimatedHeight1 - 25 - 0.7}H36.7C89.6 ${estimatedHeight1 - 25 - 0.8} 164.3 ${estimatedHeight1 - 25 - 1} 216.5 ${estimatedHeight1 - 25 - 0.8}L215.6 ${estimatedHeight1 - 25}L215.8 1L216.5 1.4C162.8 1.4 54.6 0.9 1 1Z"
        fill="white"
      />
      <foreignObject x="10" y="10" width="181" height="${estimatedHeight1 - 20}" >
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style="font-size: 14px; font-family: Inter, sans-serif; color: black; text-align: center; word-wrap: break-word;"
        >${message1.substr(0, 100)}</div>
      </foreignObject>
    </svg>
  `;

	let estimatedHeight2 = 100;
	$: estimatedHeight2 = Math.max(100, 5 + Math.ceil(message2.length / 20) * 24);

	$: svgMarkup2 = `
						<svg
								width="218"
								height="${estimatedHeight2}"
								viewBox="0 0 218 ${estimatedHeight2}"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
						>
								<path
										d="M180.576 0.974121V${estimatedHeight2 - 20}H169.675V${estimatedHeight2 - 1}L150.741 ${estimatedHeight2 - 20}H0.990234V0.974121H180.576Z"
										fill="white"
								/>
								<path
										d="M180.576 0.974031C180.576 ${(estimatedHeight2 - 20) / 2} 181.007 ${(estimatedHeight2 - 20) * 0.67} 181.007 ${estimatedHeight2 - 20}H180.576H169.675L170.105 ${estimatedHeight2 - 20}V${estimatedHeight2 - 1}V${estimatedHeight2 - 0.5}L169.245 ${estimatedHeight2 - 1 - 0.3}L150.311 ${estimatedHeight2 - 20 - 0.5}L150.741 ${estimatedHeight2 - 20}C106.562 ${estimatedHeight2 - 20} 44.4527 ${estimatedHeight2 - 20} 0.990633 ${estimatedHeight2 - 20}H0.273438V${estimatedHeight2 - 20 - 0.5}L0.416877 0.830591V0.256836H0.990633C45.7436 0.543714 135.823 0.687153 180.576 0.974031ZM180.576 0.974031C135.823 1.26091 45.7436 1.40435 1.13407 1.54779L1.70783 0.974031V${estimatedHeight2 - 20}L0.990633 ${estimatedHeight2 - 20 - 0.5}C44.1658 ${estimatedHeight2 - 20 - 0.5} 106.849 ${estimatedHeight2 - 20} 150.741 ${estimatedHeight2 - 20}H151.028L151.171 ${estimatedHeight2 - 20}L169.962 ${estimatedHeight2 - 0.5}L169.101 ${estimatedHeight2 - 1}V${estimatedHeight2 - 20}V${estimatedHeight2 - 20 - 0.5}H169.531H180.433L180.003 ${estimatedHeight2 - 20}C180.003 65.665 180.146 52.7555 180.146 39.846L180.576 0.974031Z"
										fill="#263238"
								/>
								<foreignObject x="10" y="10" width="160" height="${estimatedHeight2 - 20}" >
										<div
												xmlns="http://www.w3.org/1999/xhtml"
												style="font-size: 14px; font-family: Inter, sans-serif; color: black; text-align: center; word-wrap: break-word;"
										>${message2.substr(0, 100)}</div>
								</foreignObject>
						</svg>
				`;

	let estimatedHeight3 = 100;
	$: estimatedHeight3 = Math.max(80, 5 + Math.ceil(message3.length / 20) * 24);

	$: svgMarkup3 = `<svg
								width="218"
								height="${estimatedHeight3}"
								viewBox="0 0 218 ${estimatedHeight3}"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
						>
								<path
										d="M180.576 0.974121V${estimatedHeight3 - 20}H169.675V${estimatedHeight3 - 1}L150.741 ${estimatedHeight3 - 20}H0.990234V0.974121H180.576Z"
										fill="white"
								/>
								<path
										d="M180.576 0.974031C180.576 ${(estimatedHeight3 - 20) / 2} 181.007 ${(estimatedHeight3 - 20) * 0.67} 181.007 ${estimatedHeight3 - 20}H180.576H169.675L170.105 ${estimatedHeight3 - 20}V${estimatedHeight3 - 1}V${estimatedHeight3 - 0.5}L169.245 ${estimatedHeight3 - 1 - 0.3}L150.311 ${estimatedHeight3 - 20 - 0.5}L150.741 ${estimatedHeight3 - 20}C106.562 ${estimatedHeight3 - 20} 44.4527 ${estimatedHeight3 - 20} 0.990633 ${estimatedHeight3 - 20}H0.273438V${estimatedHeight3 - 20 - 0.5}L0.416877 0.830591V0.256836H0.990633C45.7436 0.543714 135.823 0.687153 180.576 0.974031ZM180.576 0.974031C135.823 1.26091 45.7436 1.40435 1.13407 1.54779L1.70783 0.974031V${estimatedHeight3 - 20}L0.990633 ${estimatedHeight3 - 20 - 0.5}C44.1658 ${estimatedHeight3 - 20 - 0.5} 106.849 ${estimatedHeight3 - 20} 150.741 ${estimatedHeight3 - 20}H151.028L151.171 ${estimatedHeight3 - 20}L169.962 ${estimatedHeight3 - 0.5}L169.101 ${estimatedHeight3 - 1}V${estimatedHeight3 - 20}V${estimatedHeight3 - 20 - 0.5}H169.531H180.433L180.003 ${estimatedHeight3 - 20}C180.003 65.665 180.146 52.7555 180.146 39.846L180.576 0.974031Z"
										fill="#263238"
								/>
								<foreignObject x="10" y="10" width="160" height="${estimatedHeight3 - 20}" >
										<div
												xmlns="http://www.w3.org/1999/xhtml"
												style="font-size: 14px; font-family: Inter, sans-serif; color: black; text-align: center; word-wrap: break-word;"
										>${message3.substr(0, 100)}</div>
								</foreignObject>
						</svg>
				`;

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
	<Wrapper>
		<h1 class="title center">Our Plans</h1>
		<h4 class="para center font-weight-normal">Our progress will help you to get out</h4>

		<div class="plans">
			<div class="images-illustration">
				<h3>Sponser By California</h3>
				<h4>Trusted by millions</h4>
				<img src="plans-men.svg" alt="Plans Men" class="men" />
				<img src="plans-flower.svg" alt="Plans Flower" class="flower" />

				<div class="message-right">
					{@html svgMarkup}
				</div>

				<div class="message-left-1">
					{@html svgMarkup2}
				</div>

				<div class="message-left-2">
					{@html svgMarkup3}
				</div>
			</div>

			<div class="pricing-container">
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
								<img src="/pricetick.svg" alt="tick" />
								<span class="feature-text">{@html feature.replace(/\n/g, '<br>')}</span>
							</div>
						{/each}
					</div>
				</div>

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
									<img src="/whitetick.svg" alt="tick" />

									<span class="feature-text">{@html feature.replace(/\n/g, '<br>')}</span>
								</div>
							{/each}
						</div>
					</div>

					<!-- Best Plan Sidebar -->
					<div class="best-plan-sidebar">
						<div class="best-plan-text">Best Plan</div>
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
		align-items: start;
		/* gap: clamp(10px, 5vw, 20px); */
		h4 {
			margin-bottom: calc(var(--padding-20) * 2);
			font-weight: 400;
		}
		h3 {
			padding-top: 32px;
		}
		.images-illustration {
			position: relative;
			min-width: clamp(520px, 5vw, 540px);
			.message-right,
			.message-left-1,
			.message-left-2,
			.men,
			.flower {
				position: absolute;
			}
			.message-right {
				top: 149px;
				left: 267px;
			}
			.message-left-1 {
				top: 173px;
				left: -57px;
			}

			.message-left-2 {
				top: 288px;
				left: -21px;
			}

			.men,
			.flower {
				bottom: 0;
			}

			.flower {
				right: 20px;
			}
		}

		.pricing-container {
			display: flex;
			justify-content: center;
			align-items: center;
		}

		/* Free Plan Card */
		.free-plan-card {
			background-color: white;
			border-radius: 24px 0 0 24px;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			padding: 36px 36px 47px;
			width: 40%;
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
			padding: 36px 36px 47px;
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
			align-items: flex-start;
		}

		.checkmark {
			width: 24px;
			height: 24px;
			flex-shrink: 0;
		}

		.free-plan-card .checkmark {
			color: black;
		}

		.premium-plan-card .checkmark {
			color: white;
		}

		.feature-text {
			margin-left: 12px;
			font-weight: 300;
			line-height: 1.4;
		}
	}
	.men {
		width: 67.5%;
		object-fit: contain;
		margin-top: 0;
		display: block;
		position: relative !important;
		bottom: 0 !important;
	}
	foreignObject div {
		border: 1px solid #a6a6a6;
		position: relative;
	}
	foreignObject div:after {
		content: '';
		position: absolute;
		width: 0;
		height: 0;
		border-left: 20px solid transparent;
		border-right: 20px solid transparent;

		border-top: 20px solid #f00;
		bottom: 0;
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
			min-width: 100%;
		}
		.plans {
			flex-wrap: wrap;
		}
		h3 {
			padding-top: 0 !important;
			text-align: center;
			font-size: var(--font-size-26) !important;
		}
		h4 {
			font-size: var(--font-size-18);
			text-align: center;
		}
		.men {
			width: 189px;
			margin-left: 25%;
		}
		.flower {
			width: 46px !important;
			right: 27% !important;
		}
		.message-right {
			top: 75px !important;
			left: 285px !important;
		}
		.message-left-1 {
			top: 24% !important;
			left: 17% !important;
		}
		.message-left-2 {
			top: 43% !important;
			left: 21% !important;
		}
		svg {
			width: 8.25rem !important;
		}
		.pricing-container {
			justify-content: flex-start !important;
			align-items: flex-start !important;
			overflow-x: scroll;
			flex-wrap: nowrap;
			background: #fff;
			border-radius: 22px;
			margin-top: 2.68rem;
			margin-bottom: -80px;
			z-index: 2;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			.free-plan-card {
				padding: 2rem 0.33rem 2rem 1.44rem;
				width: 70%;
				box-shadow: none;
			}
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
			background-color: #e8f1ff;
			margin-bottom: 6rem;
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

	@media only screen and (max-width: 500px) {
		.men {
			width: 205px;
		}
	}
	@media only screen and (min-width: 700px) and (max-width: 1180px) {
		.plans {
			flex-wrap: wrap;
			.free-plan-card {
				width: 40%;
			}
		}
		.images-illustration {
			text-align: center;
			.men {
				width: 49.5%;
				margin: 0 auto !important;
			}
			.message-right{
				top: 24% !important;
				left: 63% !important;
				}
				.message-left-1{
				top: 136px !important;
				left: 8%  !important;
				}
				.message-left-2 {
					top: 241px !important;
					left: 13%  !important;
					}
		} 
		.pricing-container {
					margin-block: 36px;
				}
	}


	@media only screen and (min-width:1180px) and (max-width:1500px){
	    .message-left-1 {
			left: 0  !important;
			}
			.message-left-2{
      top: 268px !important;
      left: 20px !important;
    }
	.free-plan-card,.premium-plan-card {
    padding:36px 20px 47px !important;
  }
}
@media only screen and (min-width:1400px) and (max-width:1499px){
	.message-left-1{
    left: -12% !important;
    top: 27% !important;
  }
  .message-left-2{
    top: 279px !important;
    left: -20px !important;
  }
	.free-plan-card,.premium-plan-card {
    padding:36px 20px 47px !important;
  }
}
</style>
