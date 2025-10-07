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
		window.location.href = `${PUBLIC_CHECKOUT_BASE_URL}/subscription?plan=${uuid}&country_code=${countryCode}&origin=sensei`;
	}
</script>

{#if loading}
	<CardSkelton />
{:else}
	<section class="card-section">
		<div class="p-banner"><div class="ribbon">recommended</div></div>
		<div class="card-header">
			<div class="card-header-title">
				<h4>{title} </h4>
				<span class="members">(4 members)</span>
			</div>
			{#if hasDiscount}
				<div class="discount"><span>{currency_symbol}{totalOff} </span>Off</div>
			{/if}
		</div>
		<div class="card-body">
			<div>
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
			</div>

			<div class="p-button">
				<button class="main-btn btn btn-lg btn-secondary" on:click={goToSubscription}>Buy Now</button>
			</div>
		</div>
	</section>
{/if}

<style>
	:root {
		--PrimaryAlphaPRA30: rgba(39, 102, 220, 0.3);
		--PrimaryAlphaPRA05: rgba(39, 102, 220, 0.05);
		font-family: var(--font-name-2);
	}
	.card-header{
		display: flex;
		justify-content: space-between;
		align-items: center;
        margin-top: 1rem;
	}
	.card-body{
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.card-section {
		width: 100%;
		padding:2rem 1rem;
		display: flex;
		justify-content: center;
		flex-direction: column;
		background: linear-gradient(180deg, #e2f4fe 0%, #adf5fe 100%);
		border-radius: 20px 20px 0px 20px;
		/* TL   TR   BR   BL */
		position: relative;
		border-right: 4px solid rgba(104, 225, 253, 1);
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

font-weight: 500;
font-size: 20px;
color: #2766DC ;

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
		left: 25%;
		transform: translateX(-50%);
		height: 32px;
		padding: 0 24px;
		background: linear-gradient(90deg, #096AF2 0%, #00ADD5 100%);
		color: #fff;
		font-weight: 700;
		font-size: 14px;
		line-height: 32px;
		text-transform: uppercase;	
		letter-spacing: 0.5px;
		border-radius: 0 0 16px 16px;
		box-shadow: 0 2px 8px rgba(39, 102, 220, 0.3);
		z-index: 10;
	}
    .card-header-title{
        display:flex;
        flex-direction: row;
        align-items: center;
        gap: 6px;
    
       
    }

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
    @media (max-width: 600px) {
        .card-header-title{
            display: flex;
            flex-direction: column;
                align-items: flex-start;
                margin-bottom: 1rem;
           
        }
        .ribbon{
            left: 50%;
        }
		.card-section {
			border-radius: 20px 20px 20px 20px;
		}
        h4{
			font-size: 16px;
		}
        .main-btn{
            padding: 0 2rem !important;
            height: 36px;
            font-size: 14px;
        }
        .month span {

		font-size: 30px;
		font-weight: bold;
	
	}
    p{
        font-size: 12px;
    }
	}
    @media (max-width: 450px) {
        .card-body , .card-header{
            flex-direction: column;
        }
        .card-header-title{
            align-items: center;
        }
        h4{
            font-size: 20px;
        }
        
    }
</style>
