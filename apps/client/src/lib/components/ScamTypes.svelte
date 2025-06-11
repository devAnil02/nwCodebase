<script>
	import Wrapper from './Wrapper.svelte';
	import '$lib/styles/home.css';
	import { onMount } from 'svelte';
	import { fetchData } from '../../utils/fetch';
	import { PUBLIC_SERVER_URL } from '$env/static/public';

	let data = $state(null);
	let error = $state(null);
	let hoveredItem = $state(null); // Track which item is being hovered

	onMount(async () => {
		try {
			const result = await fetchData(
				'common-section?populate[service_offer][populate][features][populate]=*&populate[service_offer][populate][scam_types][populate]=*'
			);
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
		}
	});

	// Helper functions to handle hover state
	function handleMouseEnter(index) {
		hoveredItem = index;
	}

	function handleMouseLeave() {
		hoveredItem = null;
	}
</script>

<section class="scam-types">
	<Wrapper>
		{#if data}
			<h2 class="title center">{data.heading}</h2>
			<h4 class="para center font-400">{data.sub_heading}</h4>

			<div class="scam-grid">
				{#each data.scam_types as service, index}
					<div
						role="button"
						class="scam-item"
						tabindex="0"
						onmouseenter={() => handleMouseEnter(index)}
						onmouseleave={handleMouseLeave}
					>
						{#if hoveredItem === index}
							{@html service.hover_svg}
						{:else}
							{@html service.svg}
						{/if}
						<span>{service.label}</span>
						<p>{service.description}</p>
					</div>
				{/each}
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
	.scam-types {
		padding: 2.5rem 0;
		.title {
			font-size: var(--font-size-40);
			color: var(--primary-color);
			margin-bottom: 1rem;

		}
		.para {
			color: var(--dark-color);
			font-size: var(--font-size-20);
		}

		.scam-grid {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			gap: var(--padding-25);
			padding: calc(10px + 2vw) 0;
			place-items: center;
			text-align: center;

			.scam-item {
				width: 100%;
				box-sizing: border-box;
				border-radius: 1rem;
				border: 1px solid #eeeeee;
				padding: 1.5rem 2.5rem;
				display: flex;
				text-align: start;
				align-items: start;
				flex-direction: column;
				gap: 0.5rem;
				position: relative;
				overflow: hidden;
				cursor: pointer;
				transition: all 0.3s ease;

				::before {
					position: absolute;
					content: '';
					top: 50%;
					transform: translateY(-50%);
					left: 1.5rem;
					width: 2px;
					height: 30px;
					background: var(--blue-color);
					z-index: 1;
				}

				svg {
					color: #c9c9c9;
					transition: all 0.3s ease;
				}

				span {
					color: #020202;
					font-size: var(--font-size-24);
					font-weight: 500;
					margin-top: 0.5rem;
				}
				p {
					color: var(--dark-gray);
					font-size: var(--font-size-14);
					word-wrap: break-word;
					font-weight: 300;
					overflow-wrap: break-word;
					line-height: 1.9rem;
				}
			}
			.scam-item:hover {
				box-shadow: 0px 0px 15px 0px rgba(8, 100, 228, 0.26);
				svg {
					color: black !important;
					fill: black;
					stroke: black;
				}
			}
			.scam-item img {
				width: 44px;
			}
		}
	}
	@media only screen and (max-width: 767px) {
		.scam-types {
			padding: 1.5rem 0;

			.title {
				font-size: var(--font-size-26);
				margin-bottom: 0.44rem;
			}
			.para {
				font-size: var(--font-size-14);
			}

			.scam-grid {
				grid-template-columns: 1fr;
				padding: 1rem;
				gap: 1rem;
			}

			.scam-item {
				padding: 1rem;

				img {
					width: 22px !important;
					height: 22px !important;
				}

				span {
					font-size: var(--font-size-14) !important;
				}
			}
		}
		.btn {
			font-size: var(--font-size-18);
			padding: 0.7rem 1.5rem;
			margin: 0 auto;
			display: flex;
		}
	}
</style>
