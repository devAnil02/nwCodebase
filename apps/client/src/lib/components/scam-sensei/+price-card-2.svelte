<script>
	import { PUBLIC_CHECKOUT_BASE_URL } from '$env/static/public';
	import CardSkelton from './CardSkelton.svelte';
	export let title;
	export let price;
	export let originalPrice = null; // null if no discount
	export let hasDiscount = false;
	export let currency_symbol = '$';
	export let uuid;
	export let countryCode;
	export let loading;

	function goToSubscription() {
		console.log('button clicked', uuid);
		window.location.href = `${PUBLIC_CHECKOUT_BASE_URL}/subscription?plan=${uuid}&country_code=${countryCode}`;
	}
</script>

{#if loading}
	<CardSkelton />
{:else}
	<section class="card-section">
		<h4>{title}</h4>
		<p>4 Members</p>
		<div class="number">
			{#if hasDiscount}
				<span class="original-price">{currency_symbol}{originalPrice}</span>

				<span class="discount-price">{currency_symbol}{price}</span>
			{:else}
				<span class="price">{currency_symbol}{price}</span>
			{/if}
		</div>
		<p class="billing">Billed yearly</p>
		<button class="btn btn-lg btn-secondary main-btn" on:click={goToSubscription}>Buy Now</button>

		<div class="popular">popular</div>
	</section>
{/if}

<style>
	:root {
		--PrimaryAlphaPRA30: rgba(39, 102, 220, 0.3);
		--PrimaryAlphaPRA05: rgba(39, 102, 220, 0.05);
	}
	.original-price {
		position: relative;
		color: rgba(30, 29, 39, 1);
		font-size: 22px;

		font: bold;

		margin-right: 0.5rem;
	}

	.original-price::after {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		width: 120%;
		height: 2px;
		background: red; /* line color */
		transform: rotate(-13.21deg); /* slight tilt like in your image */
	}
	.discount-price {
		font-weight: bold;
	}
	.price {
		font-weight: bold;
	}
	.number {
		width: 130px;
		height: 130px;
		background-color: #ffffff;
		border-radius: 50%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		color: #085edb;
		font-size: 30px;
		font-weight: bold;

		box-shadow: 0px 30px 60px 0px rgba(104, 225, 253, 0.25);
		margin-bottom: 35px;
	}
	.card-section {
		width: 100%;
		padding: 40px 0 30px 0;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		border-radius: 20px 20px 0px 20px;
		/* TL   TR   BR   BL */

		border-right: 8px solid rgba(104, 225, 253, 1);
		position: relative;
	}

	h4 {
		font-size: var(--font-size-22);
		font-weight: 700;
		margin: 10px 0 2px 0;
		font-size: 20px;
	}
	.main-btn {
		font-weight: 700;
		font-size: 18px;
		margin: 25px 0 0 0;
	}
	p {
		color: var(--light-gray);
		margin-bottom: 20px;
		font-size: 14px;
	}
	.popular {
		position: absolute;
		bottom: 36%;
		right: 50%;
		background-color: #68e1fd;
		transform: translate(50%, -50%);
		color: #0a2e55;
		padding: 5px 12px;
		border-radius: 16px;
		font-weight: 500;
		text-transform: uppercase;
		font-size: 14px;
	}
	.billing {
		color: var(--light-gray);
		margin-bottom: 10px;
		font-size: 18px;
		font-weight: 500;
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
</style>
