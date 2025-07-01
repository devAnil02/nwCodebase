<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	export let data;
</script>

<section id="plans" class="plans-container">
	<img src="./leaves-bg.svg" alt="bg" class="leaves-bg" />
	<img src={data.showcase_image} class="plans-bg" alt="plans" />
	<Wrapper>
		<h1 class="plan-title center">{data.heading}</h1>
		<h4 class="plan-para center font-weight-normal">{data.sub_heading}</h4>

		<div class="plans">
			<div class="images-illustration">
				<!-- <h3>Sponser By California</h3>
				<h4>Trusted by millions</h4> -->
				<img src={data.showcase_image} alt="our plans" class="men" />
			</div>

			<div class="pricing-container">
				<div class="image_slide">
					<img src={data.showcase_image} alt="our plans" class="men" />
				</div>
				<!-- Premium Plan Container -->
				<div class="premium-container">
					<!-- Premium Plan Card -->
					<div class="premium-plan-card">
						<div class="premium-price">
							{data.cards[0].price}<span class="per-month">{data.cards[0].heading}</span>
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
							{#each data.cards[0].features as feature}
								<div class="feature-item">
									<img src={feature.icon ? feature.icon : '/tickwhite.svg'} alt="tick" />

									<span class="feature-text">{feature.label}</span>
									<!-- <span class="feature-text">{@html feature.replace(/\n/g, '<br>')}</span> -->
								</div>
							{/each}
						</div>
					</div>

					<!-- Best Plan Sidebar -->
					{#if data.cards[0].best_plan}
						<div class="best-plan-sidebar">
							<div class="best-plan-text">Best Plan</div>
						</div>
					{/if}
				</div>
				<!-- Free Plan Card -->
				<div class="free-plan-card">
					<h2 class="free-plan-title">
						{data.cards[1].heading}
					</h2>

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
						{#each data.cards[1].features as feature}
							<div class="feature-item">
								<img src={feature.icon ? feature.icon : '/bluetick.svg'} alt="tick" />
								<span class="feature-text">{feature.label}</span>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</Wrapper>
</section>

<style>
	.plan-title {
		color: var(--blue-color);
		font-weight: 500;
		font-size: clamp(28px, 3.5vw, 40px);
	}
	.image_slide{
		display: none;
	}
	.plan-para {
		color: black;
		font-size: 20px;
		font-weight: 500;
		margin-bottom: 2rem;
	}

	.plans-container {
		padding: 3em 0;
		padding-bottom: 0rem;
		/* position: relative; */
		.leaves-bg {
			position: absolute;
			bottom: 0;
			left: 4%;
			max-width: 800px;
			z-index: 1;
		}
	}
	.plans {
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		padding-bottom: 1.5rem;
		z-index: 2;
		border: 1px solid black;

		/* h4 {
			margin-bottom: calc(var(--padding-20) * 2);
			font-weight: 400;
		}
		h3 {
			padding-top: 32px;
		} */
		.images-illustration {
			position: relative;
			min-width: clamp(460px, 5vw, 480px);
			align-items: center;
		}

		.pricing-container {
			display: flex;
			justify-content: start;
			align-items: center;
			margin-right: auto;
		}

		/* Free Plan Card */
		.free-plan-card {
			background-color: white;
			border-radius: 1rem;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			padding: 1.2rem 36px 1.5rem;
			width: 35%;
			display: flex;
			flex-direction: column;
			background-color: pink;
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
			/* flex: 1; */
		}

		.premium-plan-card {
			max-width: 400px;
			background-color: var(--primary-color); /* Dark blue */
			color: white;
			border-top-left-radius: 1rem;
			border-bottom-left-radius: 1rem;
			padding: 70px 36px 58px;
			flex: 1;
		}

		.premium-price {
			font-size: 40px;
			font-weight: 700;
			margin-bottom: 2.5rem;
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
			border-top-right-radius: 1rem;
			border-bottom-right-radius: 1rem;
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
			gap: 1.7rem;
		}

		.feature-item {
			display: flex;
			align-items: baseline;
		}

		.feature-text {
			margin-left: 12px;
			font-weight: 300;
			line-height: 1.4;
		}
	}
	.men {
		object-fit: contain;
		max-height: 73vh;
		min-height: 500px;
		margin-left: 5%;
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
			display: none;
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
			/* background: #fff; */
			border-radius: 1rem;
			margin-top: 2.68rem;
			margin-bottom: -80px;
			z-index: 2;
			box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
			.free-plan-card {
				padding: 2rem 0.33rem 2rem 1.44rem;
				width: 100%;
				box-shadow: none;
				background-color: red;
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
		.image_slide{
			display: block;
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
				width:fit-content;	
			}
			.premium-price,
			.free-plan-title {
				font-size: 30px;
			}
			.premium-plan-card {
				width:fit-content;
				border: 1px solid black;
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
		.image_slide{
			display: block;
		}
		.images-illustration {
			display: none;
			text-align: center;
			.men {
				width: 49.5%;
				margin: 0 auto !important;
			}
		}
		.pricing-container {
			margin-block: 36px;
			display:  flex;
			flex-wrap: wrap;
			justify-content: space-between;
		}
		.premium-plan-card{
			width:fit-content !important;
		}
	}

	@media only screen and (min-width: 1180px) and (max-width: 1500px) {
		
		.premium-plan-card {
			padding: 45px 20px 47px !important;
		}
		.free-plan-card{
			padding: 24px 20px 40px !important;

		}
	}
	@media only screen and (min-width: 1400px) and (max-width: 1499px) {
		
		.premium-plan-card {
			padding: 45px 20px 47px !important;
		}
		.free-plan-card{
			padding: 24px 20px 40px !important;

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
		position: relative;
	}
	.plans-bg {
		position: absolute;
		z-index: -1;
	}
</style>
