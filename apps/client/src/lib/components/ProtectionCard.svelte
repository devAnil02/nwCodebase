<script>
	export let title = '';
	export let quote = '';
	export let benefits = [];
</script>

<div class="protection-card">
	<h3 class="card-title">{title}</h3>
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
		box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
	}

	/* .protection-card:hover {
		transform: scale(1.03);
		border: 1px solid var(--blue-color);
		box-shadow:
			0px 2px 6px 0px rgba(56, 127, 245, 0.3),
			0px 13px 12px 0px var(--PrimaryAlphaPRA05),
			0px 24px 15px 0px var(--PrimaryAlphaPRA05),
			0px 40px 16px 0px var(--PrimaryAlphaPRA05),
			0px 62px 17px 0px var(--PrimaryAlphaPRA05);
	} */

	.card-title {
		font-size: var(--font-size-22);
		font-weight: 700;
		color: #1e1d27;
		margin: 0 0 10px 0;
		line-height: 1.3;
		text-align: left;
	}

	.card-quote {
		font-size: var(--font-size-16);
		font-style: italic;
		color: var(--light-gray);

		padding: 0;
		border: none;
		line-height: 1.5;
		text-align: left;
	}

	.benefits-section {
		margin-top: 10px;
		text-align: left;
	}

	.benefits-title {
		font-size: var(--font-size-18);
		font-weight: 600;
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
		font-size: var(--font-size-16);
		font-weight: 500;
		color: var(--light-gray);
		margin-bottom: 8px;
		line-height: 1.4;
		align-items: flex-start;
		text-align: left;
		justify-content: flex-start;
	}

	.benefit-item::before {
		content: "•";
		color: var(--blue-color);
		font-weight: bold;
		margin-right: 12px;
		flex-shrink: 0;
		margin-top: 0;
	}

	.benefit-item:last-child {
		margin-bottom: 0;
	}
</style> 