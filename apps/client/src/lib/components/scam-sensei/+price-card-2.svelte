<script>
	import { PUBLIC_CHECKOUT_BASE_URL } from '$env/static/public';
	import CardSkelton from './CardSkelton.svelte';
	export let title;
	export let price;
	export let originalPrice = null; // null if no discount
	export let hasDiscount = true;
	export let currency_symbol = '$';
	export let uuid;
	export let countryCode;
	export let loading;
	export let totalOff;
	export let monthlyAmount;
	export let description;
	function goToSubscription() {
		window.location.href = `${PUBLIC_CHECKOUT_BASE_URL}/subscription?plan=${uuid}&country_code=${countryCode}&origin=sensei`;
	}
</script>

{#if loading}
	<CardSkelton />
{:else}
	<section class="card-section">
		<div class="p-banner"><div class="ribbon">best value per person	</div></div>
		<h4>{title}</h4>
		<p class="p-description">{description}</p>
		<div class="p-member">
			<p class="members">4 members</p>
		</div>
		<hr class="border" />
		{#if hasDiscount}
			<div class="discount"><span>30% </span>Off</div>
		{/if}
		<div class="month"><span>{currency_symbol}{monthlyAmount}</span>/month</div>
		<div class="number">
			{#if hasDiscount}
				<p class="price">
					<span class="original-price">{currency_symbol}{originalPrice} </span><span
						class="discount-price">{currency_symbol}{price}</span
					>Billed annually
				</p>
			{:else}
				<p class="price">
					<span class="discount-price">{currency_symbol}{price}</span>Billed annually
				</p>
			{/if}
		</div>

		<div class="p-button">
			<button class="main-btn btn btn-lg btn-secondary" on:click={goToSubscription}>Buy Now</button>
		</div>
	</section>
{/if}

<style>
	:root {
		--PrimaryAlphaPRA30: rgba(39, 102, 220, 0.3);
		--PrimaryAlphaPRA05: rgba(39, 102, 220, 0.05);
	}
	.card-section {
		width: 100%;
		padding: 40px 0 30px 0;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		border-radius: 0px 20px 20px 0px;
		position: relative;

		/* TL   TR   BR   BL */

		border-right: 4px solid rgba(104, 225, 253, 1);
	}
	.p-description {
		font-size: 14px;
		font-weight: 500;
		color: #0a2e55;
		margin-bottom: 10px;
	}
	.original-price {
		position: relative;
		color: var(--light-gray);
		font-size: 14px;

		margin-right: 0.5rem;
	}
	.price span {
		margin-right: 6px;
	}

	.original-price::after {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		width: 110%;
		height: 2px;
		background: red; /* line color */
	}
	.month {
		color: #0a2e55;
		font-size: 18px;
		font-weight: 400;
	}
	.month span {
		color: #085edb;
		font-size: 44px;
		font-weight: bold;
		margin-right: 4px;
	}
	.number {
		display: flex;

		justify-content: center;
		align-items: center;

		box-shadow: 0px 30px 60px 0px rgba(104, 225, 253, 0.25);
	}
	.p-banner {
		overflow: hidden;
	}

	h4 {
		color: #0a2e55;

		font-weight: 700;
		margin-bottom: 10px;
		font-size: 26px;
	}
	.p-button {
		background: rgba(255, 255, 255, 0.2); /* white with some transparency */
		backdrop-filter: blur(12px);

		-webkit-backdrop-filter: blur(10px); /* for Safari */
		border-radius: 999px; /* optional: rounded corners */
		margin-top: 10px;
		padding: 6px;
	}
	.main-btn {
		font-weight: 700;
		font-size: 18px;

		padding: 0 5rem;
		height: 48px;
	}
	p {
		color: #0a2e55;

		font-weight: 500;
		font-size: 14px;
	}
	.month {
		margin: 10px 0;
	}

	.border {
		border: 1.2px dashed rgba(255, 255, 255, 1);

		width: 70%;
		margin: 24px auto;
	}
	.discount {
		border-radius: 999px;
		background: rgba(104, 253, 193, 1);
		border: 1px solid rgba(255, 255, 255, 1);
		padding: 8px 14px;
		font-weight: 500;

		font-size: 14px;
		color: #0a2e55;

		text-align: center;
	}
	.discount span {
		font-weight: 700;
		margin-right: 4px;
		margin-bottom: 10px;
	}

	.ribbon {
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		height: 32px;
		padding: 0 16px;
		background: linear-gradient(90deg, #096AF2 0%, #00ADD5 100%);
		color: #fff;
		font-weight: 700;
		font-size: 12px;
		line-height: 32px;
		text-transform: uppercase;	
		letter-spacing: 0.3px;
		border-radius: 0 0 16px 16px;
		box-shadow: 0 2px 8px rgba(39, 102, 220, 0.3);
		z-index: 10;
		white-space: nowrap;
		max-width: 90%;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.p-member {
		display: inline-block; /* shrink to fit content */
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		padding: 2px; /* thickness of the border */
		border-radius: 999px; /* full pill */
	}

	@media (max-width: 1024px) {
		h4{
			font-size: 22px;
		}
	}
	.members {
		border-radius: 999px;
		background: #ffffff; /* inner background */
		padding: 6px 16px; /* balanced padding */
		font-weight: 700;
		font-size: 14px;
		color: #0a2e55;
		text-align: center;
		line-height: 1; /* keeps pill compact */
	}

	@media (max-width: 600px) {
		.card-section {
			border-radius: 20px 20px 20px 20px;
		}
	}
</style>
