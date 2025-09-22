<script>
	export let title = '';
	export let quote = '';
	export let benefits = [];
	export let image = '';
</script>	

<div class="protection-card">
	<div class="card-title">
		<img src={image} alt="protect-bg" class="protect-bg">
		<h3 class="card-title-text">{title}</h3>
	</div>
	<div class="divider"></div>	
	<p class="card-quote">"{quote}"</p>
	
	<div class="benefits-section">
		<h4 class="benefits-title">What you get:</h4>
		<ul class="benefits-list">
			{#each benefits as benefit}
				<li class="benefit-item">{benefit}</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	:root {
		--PrimaryAlphaPRA30: rgba(39, 102, 220, 0.3);
		--PrimaryAlphaPRA05: rgba(39, 102, 220, 0.05);
		--blue-color: #2766DC;
		--light-gray: #6B7280;
		--font-size-16: 16px;
		--font-size-18: 18px;
		--font-size-20: 20px;
		--font-size-22: 22px;
	}

	.protection-card {
		background: white;
		padding: 30px;
		
		border-radius: 10px;
		transition: transform 0.3s ease-in-out, border 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
		text-align: left;
		max-width: 430px;
		
	}

	.protection-card:hover {
		transform: scale(1.03);
		border: 1px solid;
		border-image-source: linear-gradient(180deg, #E2F4FE 0%, #ADF5FE 100%);
		box-shadow: 
			0px 2px 6px 0px var(--PrimaryAlphaPRA30),
			0px 13px 12px 0px var(--PrimaryAlphaPRA05),
			0px 24px 15px 0px var(--PrimaryAlphaPRA05),
			0px 40px 16px 0px var(--PrimaryAlphaPRA05),
			0px 62px 17px 0px var(--PrimaryAlphaPRA05);
	}

	.card-title {
		display: flex;
		align-items: center;
		gap: 20px;
		font-size: var(--font-size-22);
		font-weight: 700;
		color: #1e1d27;
		margin: 0 0 10px 0;
		line-height: 1.3;
		text-align: left;
	}

	.card-title-text{
		font-size: 22px;
		font-weight: 500;
		color: #1E1D27;
	}

	.card-quote {
		font-size: var(--font-size-16);
		
		color: var(--light-gray);

		padding: 0;
		border: none;
		line-height: 1.5;
		text-align: left;
		font-weight: 500;
	}

	.benefits-section {
		margin-top: 10px;
		text-align: left;
	}

	.benefits-title {
		font-size: var(--font-size-20);
		font-weight: 700;
		color: #1e1d27;
		margin-bottom: 12px;
		text-align: left;
	}

	.benefits-list {
		list-style: none;
		padding-left: 0;
		margin: 0;
		text-align: left;
	}

	.benefit-item {
		display: flex;
		font-size: var(--font-size-14);
		font-weight: 400;
		color: #1E1D27;
		margin-bottom: 16px;
		line-height: 1.4;
		align-items: flex-start;
		text-align: left;
		justify-content: flex-start;
	}

	.benefit-item::before {
		content: "";
		background-image: url("data:image/svg+xml,%3Csvg width='22' height='22' viewBox='0 0 22 22' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.8801 21.6134C4.95204 21.6134 0.146729 16.8081 0.146729 10.8801C0.146729 4.95204 4.95204 0.146729 10.8801 0.146729C16.8081 0.146729 21.6134 4.95204 21.6134 10.8801C21.6134 16.8081 16.8081 21.6134 10.8801 21.6134ZM9.80995 15.1734L17.3984 7.58385L15.8807 6.06616L9.80995 12.138L6.77349 9.10155L5.2558 10.6192L9.80995 15.1734Z' fill='%2322CE83'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-size: contain;
		width: 22px;
		height: 22px;
		margin-right: 12px;
		flex-shrink: 0;
		margin-top: 0;
		display: inline-block;
	}

	.benefit-item:last-child {
		margin-bottom: 0;
	}
	.divider{
		width: 100%;
		height: 1px;
		background-color: #EAF1FA;
		margin: 24px 0;
	}
</style> 