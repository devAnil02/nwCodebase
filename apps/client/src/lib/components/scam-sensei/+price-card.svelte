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
		<h4>{title}</h4>
		<p class="p-description">{description}</p>
		<div class="p-member">
			<p class="members">2 members</p>
		</div>
		<hr class="border" />
		{#if hasDiscount}
			<div class="discount"><span>23% </span>Off</div>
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
		font-family: var(--font-name-2);
	}
	.card-section {
		width: 100%;
		padding: 40px 0 30px 0;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		border-radius: 20px 0px 0px 20px;
		/* TL   TR   BR   BL */

		border-right: 4px solid rgba(104, 225, 253, 1);
	}
	.p-description {
		font-size: 14px;
		font-weight: 500;
		color: #0a2e55;
		margin-bottom: 10px;
	}
	.month {
		color: #0a2e55;
		font-size: 18px;
		font-weight: 400;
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
	.p-member {
		display: inline-block; /* shrink to fit content */
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		padding: 2px; /* thickness of the border */
		border-radius: 999px; /* full pill */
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
	/* .card-section:hover {
		transform: scale(1.03);
		transition: transform 0.3s ease-in-out;
		border: 1px solid var(--blue-color);
		box-shadow:
			0px 2px 6px 0px rgba(56, 127, 245, 0.3),
			0px 13px 12px 0px var(--PrimaryAlphaPRA05),
			0px 24px 15px 0px var(--PrimaryAlphaPRA05),
			0px 40px 16px 0px var(--PrimaryAlphaPRA05),
			0px 62px 17px 0px var(--PrimaryAlphaPRA05);
	} */

	@media (max-width: 1024px) {
		h4{
			font-size: 22px;
		}
	}

	@media (max-width: 600px) {
		.card-section {
			border-radius: 20px 20px 20px 20px;
		}
	}
</style>
