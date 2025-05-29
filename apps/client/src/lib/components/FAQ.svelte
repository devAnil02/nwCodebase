<script>
	import { fade, fly } from 'svelte/transition';
	import Wrapper from './Wrapper.svelte';

	let faqs = [
		{
			question: 'What is unscammed?',
			answer:
				"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
			open: true
		},
		{
			question: 'How we work?',
			answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
			open: false
		},
		{
			question: 'How do I know if I’ve been scammed?',
			answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
			open: false
		},
		{
			question: 'Can I get my money back after a scam?',
			answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
			open: false
		},
		{
			question: 'How can I report a scam?',
			answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
			open: false
		}
	];

	function toggleFAQ(index) {
		faqs = faqs.map((faq, i) => ({
			...faq,
			open: i === index ? !faq.open : false
		}));
	}
</script>

<div class="faq-container">
	<Wrapper>
		<section>
			<h1 class="faq-header">Any Questions?</h1>
			<p class="faq-subheader">We Got You</p>
			<p>
				Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
				been the industry's standard dummy text ever since the 1500s.
			</p>

			<button class="btn">Get Protected Now</button>
		</section>

		<section>
			{#each faqs as faq, index}
				<div class="faq-item">
					<button class="faq-question flex justify-between" on:click={() => toggleFAQ(index)}>
						{faq.question}
						{#if faq.open}
							<img src="up-arrow.svg" alt="Open" />
						{:else}
							<img src="down-arrow.svg" alt="Close" />
						{/if}
					</button>
                   <div>
					{#if faq.open}
					<small
						
						class="faq-answer show">{faq.answer}</small
					>
				{/if}
				   </div>
					
				</div>
			{/each}
		</section>
	</Wrapper>
</div>

<style>
		.btn {
    margin-top: 2rem;
  }

  @media only screen and (min-width:1200px){
	.faq-subheader {
		font-size: var(--font-size-30);
	}	
	.btn {
		padding: var(--padding-15) var(--padding-40);}
  }
	@media only screen and (max-width: 767px) {
		section {
			h1 {
				font-size: var(--font-size-26);
				text-align: center;
				font-weight: 500;
			}
			p.faq-subheader {
				font-weight: 500;
				margin-block: 0.4rem;

			}
			button {
				font-size: var(--font-size-18);
				margin: 17px auto 0;
				display: flex;
				padding: 0.63rem 1.44rem;
				font-weight: 600;
			}
		}
		p {
			font-size: var(--font-size-14);
			text-align: center;
		}
		.faq-item {
			border-color: #f9f9f9;
			padding: 0.8rem 0 0.5rem;
		}
		.faq-question {
			font-size: var(--font-size-14) !important;
			padding: 0 !important;
			margin-top: 0;
			img{
				width:16px;
			}
		}
		.faq-answer {
			font-size: var(--font-size-12);
			padding: .5rem 0 0 !important;
  }
	}

</style>
