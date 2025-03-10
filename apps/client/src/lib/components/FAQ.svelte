<script>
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
		faqs = faqs.map((faq, i) =>
			i === index ? { ...faq, open: !faq.open } : { ...faq, open: false }
		);
	}
</script>

<div class="faq-container">
	<Wrapper>
		<section>
			<h1 class="faq-header">Any Questions?</h1>
			<h2 class="faq-subheader">We Got You</h2>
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

					<small class={`faq-answer ${faq.open ? 'show' : ''}`}>{faq.answer}</small>
				</div>
			{/each}
		</section>
	</Wrapper>
</div>
