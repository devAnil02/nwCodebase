<script>
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';

	let isOpen = false;
	export let close;

	// Check localStorage when component mounts
	onMount(() => {
		const disclaimerDismissed = localStorage.getItem('disclaimerDismissed');
		if (disclaimerDismissed !== 'true') {
			isOpen = true;
		}
	});

	function handleClose() {
		isOpen = false;
		// Store in localStorage that the user closed the disclaimer
		localStorage.setItem('disclaimerDismissed', 'true');
		if (typeof close === 'function') {
			close();
		}
	}
</script>

{#if isOpen}
	<div
		class="disclaimer"
		in:fly={{ x: 0, y: -200, duration: 1000 }}
		out:fly={{ x: 0, y: +200, duration: 1000 }}
	>
		<div class="header">
			<img src="/danger_triangle.svg" alt="Warning" class="conatct img" />
			<h4>Disclaimer</h4>
			<button class="close-btn" on:click={handleClose}>&times;</button>
		</div>
		<p>
			The information provided on this unscammed is for general informational purposes only. All
			content is provided in good faith; however, we make no representations or warranties, express
			or completeness of any information.
		</p>
	</div>
{/if}

<style>
	.disclaimer {
		background-color: var(--white-color);
		position: fixed;
		bottom: 2%;
		left: 2%;
		z-index: 1000;
		max-width: 300px;
		border-radius: 10px;
		box-shadow: 5px 0px 10px 5px #06336133;
		padding: var(--padding-15);
		border: 1px solid var(--border-color);

		img {
			width: 24px;
			height: 24px;
		}

		.header {
			display: flex;
			gap: 0.8rem;
			align-items: center;
			position: relative;

			h4 {
				font-size: clamp(var(--font-size-16), 2vw, var(--font-size-20));
			}

			margin-bottom: calc(1rem / 2);

			.close-btn {
				background: none;
				border: none;
				font-size: 2.5rem;
				font-weight: 300;
				cursor: pointer;
				margin-left: auto;
				color: var(--light-gray);
				position: absolute;
				top: -10px;
				right: -10px;
			}
		}

		p {
			font-size: clamp(var(--font-size-12), 1.2vw, var(--font-size-14));
			line-height: 1.5;
			/* text-align: justify; */
		}
	}

	@media only screen and (max-width: 767px) {
		.disclaimer {
			display: none;
		}
	}
</style>
