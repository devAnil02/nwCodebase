<script context="module">
	export async function load({ fetch }) {
		try {
			const response = await fetch('common-section?populate[faq][populate]=*');
			if (!response.ok) {
				throw new Error(`Failed to fetch: ${response.status}`);
			}
			const result = await response.json();
			const faqData = result.data.faq;
			
			// Initialize faqs with first item open by default
			const faqs = faqData?.faqs?.map((faq, index) => ({
				...faq,
				open: index === 0
			}));

			return {
				props: {
					serverData: faqData,
					serverFaqs: faqs
				}
			};
		} catch (err) {
			console.error('Failed to fetch data:', err);
			return {
				status: 500,
				error: 'Failed to load FAQ data'
			};
		}
	}
</script>

<script>
	import { slide } from 'svelte/transition';
	import Wrapper from './Wrapper.svelte';
	import { modalStore } from '../../stores/storeModal';
	import '$lib/styles/home.css'
	
	// Data from server
	const { serverData, serverFaqs } = $props();
	
	// Client-side state
	let faqs = $state(serverFaqs);
	let modalState;
	const unsubscribe = modalStore.subscribe((state) => {
		modalState = state;
	});

	function toggleFAQ(index) {
		faqs = faqs.map((faq, i) => ({
			...faq,
			open: i === index ? !faq.open : false
		}));
	}
</script>

{#if serverData}
<section id="faqs" class="faq-container">
	<Wrapper>
			<section class=" top">
				<h1 class="faq-header">{serverData.heading}</h1>
				<p class="faq-subheader">{serverData.sub_heading}</p>
				<p class="faq_desc">
					{serverData.description}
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
		</Wrapper>
	</section>
	{/if}

<style>
	.btn {
		margin-top: 2rem;
	}
	.faq-container {
	.btn {
		border: none;
		background-color: var(--primary-color);
		color: var(--white-color);
		position: relative;
		overflow: hidden;
		transition: all 0.3s ease;
	}

	.btn:hover {
		padding-right: 3rem;
	}

	.btn::after {
		content: '→';
		font-weight: bold;
		position: absolute;
		right: 1rem;
		opacity: 0;
		transform: translateX(-10px);
		transition: all 0.3s ease;
	}

	.btn:hover::after {
		opacity: 1;
		transform: translateX(0);
	}
}

.faq-container {
	padding: 2rem 0;
	.wrapper {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));

		gap: clamp(var(--padding-10), 5vw, var(--padding-25));

		/* padding: clamp(var(--padding-15), 5vw, var(--padding-30))
			clamp(var(--padding-10), 5vw, var(--padding-20)); */
	}

	.faq-header {
		font-size: clamp(28px, 3.5vw, 36px);
		font-weight: 400;
		color: var(--blue-color);
	}

	.faq-subheader {
		font-size: clamp(1rem, 3.5vw, 18px);
		line-height: 1.5;
		color: var(--dark-gray);
		margin: 0 0 clamp(var(--padding-10), 3.5vw, var(--padding-20)) 0;
	}

	.btn {
		background-color: var(--blue-color) !important;
	}

	.faq-item {
		border-bottom: 1px solid var(--border-color);

		&:last-of-type {
			border-bottom: none;
		}
		.faq-question {
			font-family: inherit;
			font-size: clamp(1.1rem, 5vw, var(--font-size-20));
			padding: var(--padding-15) 0;
			background: none;
			border: none;
			cursor: pointer;
			width: 100%;
			text-align: left;
		}
		.faq-answer {
			color: var(--dark-gray);
			padding-bottom: var(--padding-15);
			display: block;
		}
	}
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
		.faq-answer {
			font-size: var(--font-size-12);
			font-weight: 400;
			line-height: 1.83;
			padding: 0.5rem 0 0 !important;
			color: var(--dark-gray);
		}
	}
</style>