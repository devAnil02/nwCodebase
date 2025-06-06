<script>
	import Wrapper from './Wrapper.svelte';
	import '$lib/styles/home.css';
	import { onMount } from 'svelte';
	import { fetchData } from '../../utils/fetch';
	import { PUBLIC_SERVER_URL } from '$env/static/public';
	let data = $state(null);
	let error = $state(null);

	onMount(async () => {
		try {
			const result = await fetchData('common-section?populate[service_offer][populate][features][populate]=*');
			data = {
				...result.data.service_offer,
				features: result.data.service_offer?.features?.map((feature) => ({
					...feature,
					icon: feature.icon?.url ? `${PUBLIC_SERVER_URL}${feature.icon?.url}` : null
				}))
			};
		} catch (err) {
			error = err;
			console.error('Failed to fetch data:', err);
		} finally {
		}
	});
</script>

<section class="scam-types">
	<Wrapper>
		{#if data}
		<h2 class="title center">{data.heading}</h2>
		<h4 class="para center font-400">{data.sub_heading}</h4>

		<div class="scam-grid">
			{#each data.features as service}
				<div class="scam-item">
					<img src={service.icon} alt={service.label} />
					<p>{service.label}</p>
				</div>
			{/each}
			<!-- <div class="scam-item">
				<img src="/scams/candlestick-chart.svg" alt="Binary Options" />
				<p>Binary Options</p>
			</div>
			<div class="scam-item">
				<img src="/scams/virtual-currency.svg" alt="Digital Currency" />
				<p>Digital Currency</p>
			</div>
			<div class="scam-item">
				<img src="/scams/change.svg" alt="Forex" />
				<p>Forex</p>
			</div>
			<div class="scam-item">
				<img src="/scams/pass.svg" alt="Identity Theft" />
				<p>Identity Theft</p>
			</div>
			<div class="scam-item">
				<img src="/scams/apartment.svg" alt="Property Scams" />
				<p>Property Scams</p>
			</div>
			<div class="scam-item">
				<img src="/scams/phishing.svg" alt="Credit Card Phishing" />
				<p>Credit card phishing</p>
			</div>
			<div class="scam-item">
				<img src="/scams/bear-market.svg" alt="Stock Trading" />
				<p>Stock trading</p>
			</div>
			<div class="scam-item">
				<img src="/scams/ellipsis.svg" alt="Other Scams" />
				<p>Other Scams</p>
			</div> -->
		</div>

		<div class="scam-btn center">
			<button class="btn">Get Protected Now</button>
		</div>
		{/if}
	</Wrapper>
</section>


<style>
 .btn {
	background: #063361 !important;
}
	@media only screen and (max-width:767px){
   h2{
	font-size: var(--font-size-26);
	margin-bottom: 0.44rem;
   }
   h4{
	font-size: var(--font-size-14);
   }
 .scam-item img {
	width: 22px !important;
	height: 22px !important;
}
.scam-item p{
	font-size: var(--font-size-14);
	font-weight: 600;
}
.scam-grid {
	padding: 1.63rem 1.63rem 2.25rem;
}
.btn {
	font-size: var(--font-size-18);
	padding: .7rem 1.50rem;
	margin: 0 auto;
	display: flex;
}
	}
</style>
