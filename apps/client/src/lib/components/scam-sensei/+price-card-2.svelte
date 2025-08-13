<script>
	export let title;
	export let price;
	export let originalPrice = null; // null if no discount
	export let hasDiscount = false;
	export let currency_symbol = '$';
</script>

<section class="card-section">
	<div class="number">
		{#if hasDiscount}
			<span class="original-price">{currency_symbol}{originalPrice}</span>
			<span class="discount-price">{currency_symbol}{price}</span>
		{:else}
			<span class="price">{currency_symbol}{price}</span>
		{/if}
		<span>/month</span>
	</div>

	<h4>{title}</h4>
	<p>4 Members</p>
	<button class="btn btn-lg btn-secondary main-btn">Buy Now</button>

	<div class="popular">popular</div>
</section>

<style>
	:root {
		--PrimaryAlphaPRA30: rgba(39, 102, 220, 0.3);
		--PrimaryAlphaPRA05: rgba(39, 102, 220, 0.05);
	}
	.original-price {
		text-decoration: line-through;
		color: gray;
		margin-right: 0.5rem;
	}
	.discount-price {
		color: red;
		font-weight: bold;
	}
	.price {
		font-weight: bold;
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
		font-weight: bold;
		font-size: 44px;
		box-shadow: 0px 30px 60px 0px rgba(104, 225, 253, 0.25);
		margin-bottom: 35px;
	}
	.number span {
		font-size: 18px;
		color: #0a2e55;
		font-weight: 400;
	}

	h4 {
		font-size: var(--font-size-22);
		font-weight: 700;
		margin: 10px 0 2px 0;
		font-size: 26px;
	}
	.main-btn {
		font-weight: 700;
		font-size: 18px;
		margin: 25px 0 0 0;
	}
	p {
		color: var(--light-gray);
		margin-bottom: 35px;
		font-size: 14px;
	}
	.popular {
		position: absolute;
		top: 40%;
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
