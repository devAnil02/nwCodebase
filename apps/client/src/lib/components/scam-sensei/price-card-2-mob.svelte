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
		<div class="p-banner"><div class="ribbon">best value per person</div></div>
		<div class="card-header">
			<div class="card-header-title">	
				<div>
					<h4>{title} </h4>
					<p class="p-description">{description}</p>
				</div>
	
				<div class="p-member">
					<p class="members">4 members</p>
				</div>
			</div>
			{#if hasDiscount}
				<div class="discount"><span>30% </span>Off</div>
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
	
		position: relative;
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
	
		font-size: 26px;
	}
	.p-button {
		background: rgba(255, 255, 255, 0.2); 
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(10px); 
		border-radius: 999px; 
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
    .card-header-title{
        display:flex;
        flex-direction: row;
        align-items: start;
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
			text-align: center;
        }
        
    }
</style>
