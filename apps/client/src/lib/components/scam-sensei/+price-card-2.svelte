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

	function goToSubscription() {
		console.log('button clicked', uuid);
		window.location.href = `${PUBLIC_CHECKOUT_BASE_URL}/subscription?plan=${uuid}&country_code=${countryCode}`;
	}
</script>

{#if loading}
	<CardSkelton />
{:else}
	<section class="card-section">
		<div class="p-banner"><div class="ribbon">POPULAR</div></div>
		<h4>{title}</h4>
		<p>Only For 4 Members</p>
		<hr class="border" />
		{#if hasDiscount}
			<div class="discount"><span>{currency_symbol}{totalOff} </span>Off</div>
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

		<button class="main-btn btn btn-lg btn-secondary" on:click={goToSubscription}>Buy Now</button>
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
		border-radius: 20px 20px 0px 20px;
		position: relative;
		
		/* TL   TR   BR   BL */

		border-right: 8px solid rgba(104, 225, 253, 1);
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
		transform: rotate(-13.21deg); /* slight tilt like in your image */
	}

	.month span {
		color: #085edb;
		font-size: 44px;
		font-weight: bold;
	}
	.number {
		display: flex;

		justify-content: center;
		align-items: center;

		box-shadow: 0px 30px 60px 0px rgba(104, 225, 253, 0.25);
	}
	.p-banner{
		overflow: hidden;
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
		margin: 40px 0 0 0;
		padding: 0 5rem;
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
	/* .banner {
		position: absolute;
		top: 20px;
		right: -35px;
		background: #2ecbfa;
		color: white;
		font-weight: 700;
		font-size: 12px;
		padding: 6px 40px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		transform: rotate(45deg);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
	}

	.banner::before {
		content: '';
		position: absolute;
		left: 0;
		top: 100%;
		border-left: 6px solid transparent;
		border-top: 6px solid #208fb2;
	}

	.banner::after {
		content: '';
		position: absolute;
		right: 0;
		top: 100%;
		border-right: 6px solid transparent;
		border-top: 6px solid #208fb2;
	} */

	.ribbon {
  position: absolute;
  top: 0;
  right: 0;
  height: 28px;
  padding: 0 16px 0 26px; /* more left padding so text clears the cut */

  background: #2ecbfa;
  color: #fff;
  font-weight: 700;
  font-size: 12px;
  line-height: 28px;
  text-transform: uppercase;

  /* inward cut shape */
  clip-path: polygon(
    0 0,
    calc(100% - 0px) 0,
    100% 0,
    100% 100%,
    calc(100% - 0px) 100%,
    0 100%,
    12px 50%   /* inward notch pointing inside */
  );

  border-radius: 0 8px 0 0; /* keep rounded right corner */
}


</style>
