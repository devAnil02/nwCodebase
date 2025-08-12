<script>
	import { modalStore } from '../../stores/multilevelStoreModel';
	import { onMount } from 'svelte';
	// import { event } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	import { fetchData } from '../../utils/fetch';
	import { PUBLIC_SERVER_URL } from '$env/static/public';
	import MultiLevelReportModal from './MultiLevelReportModal.svelte';
	import Chevron from './ui/icons/Chevron.svelte';
	import '$lib/styles/home.css';
	import Select from 'svelte-select';

	import '$lib/styles/select.css';

	let data = $state(null);
	let error = $state(null);
	let selectScam = $state('');
	let { scamTypes } = $props();
	let chevronBtn = null;

	onMount(async () => {
		try {
			const result = await fetchData(
				'common-section?populate[service_form][populate][features][populate]=*'
			);
			data = {
				...result.data.service_form,
				features: result.data.service_form?.features?.map((feature) => ({
					...feature,
					icon: feature.icon?.url ? `${PUBLIC_SERVER_URL}${feature.icon?.url}` : null
				}))
			};
			chevronBtn = document.querySelector('.chevron');
            if (chevronBtn) {
                chevronBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                });
            }
		} catch (err) {
			error = err;
			console.error('Failed to fetch data:', err);
		} finally {
		}
	});

	function handleSubmit(e) {
		e.preventDefault();
		if (selectScam) {
			modalStore.toggleModal();
		} else {
			alert('Please select a scam type');
		}
	}

	let items = scamTypes?.map((s) => ({ value: s.label, label: s.label }));
</script>

<section class="free-services">
	<Wrapper>
		{#if data}
			<div class="mobile_padding">
				<h2 class="title">{data.heading}</h2>
				<h4 class="para">{data.sub_heading}</h4>
			</div>

			<div class="search-form">
				<div>
					<!-- on:pointerup={(e)=>{e.preventDefault(); e.stopPropagation()}}
							on:hoverItem={(e)=>{e.preventDefault(); e.stopPropagation()}}
							on:keydown={(e)=>{e.preventDefault(); e.stopPropagation()}}
							on:focus={(e)=>{e.preventDefault(); e.stopPropagation()}}
							on:blur={(e)=>{e.preventDefault(); e.stopPropagation()}} -->
					<form onsubmit={handleSubmit}>
						<Select
							showChevron
							placeholder="Please select scam type"
							{items}
							{selectScam}
							on:clear={() => (selectScam = '')}
							on:select={(e) => {
								selectScam = e.detail.value;
							}}
						/>
						<button type="submit" class="btn btn-scam"> Submit </button>
					</form>
				</div>
			</div>

			<div class="features">
				{#each data.features as feature}
					<div class="service_point">
						<img src={feature?.icon ? feature.icon : '/check.svg'} alt={feature.title} />
						{feature.label}
					</div>
				{/each}
			</div>
		{/if}
		<div></div>
	</Wrapper>
</section>
<div>
	<MultiLevelReportModal />
</div>

<!-- {#each data.scam_types as scam}
						<option value={scam.value}>{scam.label}</option>
					{/each} -->
<!-- <option value="scam-assessment">Scam assessment</option>
					<option value="case-evaluation">Case evaluation</option>
					<option value="reporting-guidance">Reporting guidance</option> -->
<style>
	.free-services {
		padding-block: 2.625rem;
	}

	.btn {
		padding: 1rem 5.63rem !important;
		margin-left: 5px;
	}
	.features {
		justify-content: space-evenly;
		gap: 0;
		font-size: var(--font-size-16) !important;
	}
	.service_point {
		border: 0px solid white;
	}
	.features {
		gap: 1rem;
		flex-wrap: wrap;
		text-align: center;
		border: 0px solid wheat;
	}
	.features img {
		padding-right: 0.63rem;
	}
	.search-form {
		display: flex;
		justify-content: center;

		border: 0px solid white;

		> div {
			width: 60%;
		}

		form {
			display: flex;
			gap: 0.5rem;
			align-items: stretch;
		}

		:global(.svelte-select){
			:global(.indicators){
				pointer-events: none;

				:global(svg){
				pointer-events: none;

					color:var(--light-gray) !important;
				}

			}
		}
	}

	@media only screen and (max-width: 767px) {
		.free-services {
			padding: 0 1.31rem 1rem;
			.search-form {
				.btn {
					width: 60%;
					max-width: 220px;
					padding: 0.875rem 0 !important;
					/* font-size: var(--font-size-18) !important; */
					font-weight: 600;
					margin: 0 auto;
					/* margin-left: 0px !important; */
				}
				padding: var(--padding-10) 0 !important;
			}
		}
		.features {
			margin-top: 0.6rem;
			text-align: left;
			justify-content: start !important;
			gap: 0.25rem;
			.service_point {
				font-size: 12px;
				font-weight: 400;
			}
		}
		.mobile_padding {
			padding-left: 2rem;
			padding-right: 2rem;
		}
		h2 {
			font-size: var(--font-size-26);
		}
		h4 {
			font-size: var(--font-size-14);
		}
		form {
			width: 100%;
		}

		.search-form {
			> div {
				width: 100%;
			}

			form {
				flex-direction: column;
			}
		}

		.features img {
			/* padding-right: 0.25rem; */
			padding-left: 0.25rem;
		}
	}

	@media only screen and (min-width: 768px) and (max-width: 1024px) {
		.search-form {
			form {
				display: flex;
				button {
					padding: 0 41px !important;
				}
			}
		}
	}
</style>
