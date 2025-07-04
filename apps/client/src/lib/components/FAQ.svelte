<script>
	import { fade, fly, slide } from 'svelte/transition';
	import Wrapper from './Wrapper.svelte';
	import { onMount } from 'svelte';
	import { fetchData } from '../../utils/fetch';
	import { modalStore } from '../../stores/storeModal';
	// Subscribe to the store
	let modalState;
	const unsubscribe = modalStore.subscribe((state) => {
		modalState = state;
	});
	// export let data;

	let data = $state(null);
	let error = $state(null);
	let faqs = $state(null);
	function toggleFAQ(index) {
		// faqs = data.faqs.map((faq, i) => ({
		faqs = faqs.map((faq, i) => ({
			...faq,
			// open: i === index ? !faq.open : faq.open
			open: i === index ? !faq.open : false
		}));
	}

	onMount(async () => {
		try {
			const result = await fetchData('common-section?populate[faq][populate]=*');
			data = result.data.faq;
			// faqs = data?.faqs?.map((faq) => ({ ...faq, open: false }));
			faqs = data?.faqs?.map((faq, index) => ({
				...faq,
				open: index === 0
			}));
		} catch (err) {
			error = err;
			console.error('Failed to fetch data:', err);
		} finally {
		}
	});
</script>

<section id="faqs" class="faq-container">
	<Wrapper>
		{#if data}
			<section class=" top">
				<h1 class="faq-header">{data.heading}</h1>
				<p class="faq-subheader">{data.sub_heading}</p>
				<p class="faq_desc">
					{data.description}
				</p>

				<button class="btn" onclick={modalStore.toggleModal()}>Get Protected Now</button>
			</section>

			<section class="bottom">
				{#each faqs as faq, index}
					<div class="faq-item">
						<button class="faq-question flex justify-between" onclick={() => toggleFAQ(index)}>
							{faq.question}
							{#if faq.open}
								<img src="up-arrow.svg" alt="Open" />
							{:else}
								<img src="down-arrow.svg" alt="Close" />
							{/if}
						</button>
						<div>
							{#if faq.open}
								<small class="faq-answer show" transition:slide>{faq.answer}</small>
							{/if}
						</div>
					</div>
				{/each}
			</section>
		{/if}
	</Wrapper>
</section>

<style>
	.btn {
		margin-top: 2rem;
	}

	@media only screen and (min-width: 1200px) {
		.faq-subheader {
			font-size: var(--font-size-30);
		}
		.btn {
			padding: var(--padding-15) var(--padding-40);
		}
	}
	@media only screen and (max-width: 767px) {
		section {
			.faq-header {
				font-size: var(--font-size-26);
				text-align: center;
				font-weight: 500;
				line-height: 1.73;
			}
			.btn {
				margin-top: 1rem;
				margin-bottom: 1rem;
			}
			p.faq-subheader {
				font-weight: 500;
				text-align: center;
				/* margin-block: 0.4rem; */
				color: #111111;
				font-size: 14px;
			}
			button {
				font-size: var(--font-size-18);
				margin: 17px auto 0;
				display: flex;
				padding: 0.63rem 1.44rem;
				font-weight: 600;
			}
		}
		.faq-container {
			/* padding: 1rem 0 !important; */
			padding-top: 0rem;
			padding-bottom: 0rem;
		}
		.faq_desc {
			font-size: var(--size-14);
			text-align: center;
			line-height: 1.57;
			font-weight: 400;
		}
		.faq-item {
			border-color: #cccccc;
			padding: 0.8rem 0 0.5rem;
			transition: all 0.5s ease-in-out;
			cursor: pointer;
		}
		/* .faq-question {
			font-size: var(--font-size-14) !important;
			font-weight: 500;
			line-height: 2.14;
			color: var(--dark-gray);
			padding: 0 !important;
			margin-top: 0;

			img {
				width: 16px;
			}
		} */
		.faq-answer {
			font-size: var(--font-size-12);
			font-weight: 400;
			line-height: 1.83;
			padding: 0.5rem 0 0 !important;
			color: var(--dark-gray);
		}
	}
</style>
