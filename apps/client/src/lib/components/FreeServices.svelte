<script>
	import { modalStore } from '../../stores/multilevelStoreModel';
	import { onMount } from 'svelte';
	// import { event } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	import { fetchData } from '../../utils/fetch';
	import { PUBLIC_SERVER_URL } from '$env/static/public';
	import MultiLevelReportModal from './MultiLevelReportModal.svelte';
	import '$lib/styles/home.css';
	let data = $state(null);
	let error = $state(null);
	let selectScame = $state('');
	let { scamTypes } = $props();

	console.log(scamTypes, "FreeServices")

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
		} catch (err) {
			error = err;
			console.error('Failed to fetch data:', err);
		} finally {
		}
	});

	function handleSubmit(e) {
		e.preventDefault();
		if (selectScame) {
			modalStore.toggleModal();
		} else {
			alert('please select a scame type');
		}
	}

</script>

<section class="free-services">
	<Wrapper>
		{#if data}
			<div class="mobile_padding">
				<h2 class="title">{data.heading}</h2>
				<h4 class="para">{data.sub_heading}</h4>
			</div>

			<div class="search-form flex justify-center">
				<form onsubmit={handleSubmit}>
					<select class="" bind:value={selectScame}>
						<option value="" disabled selected>Choose a scam type</option>
						{#each scamTypes as scam}
							<option value={scam.label}>{scam.label}</option>
						{/each}
					</select>
					<button type="submit" class="btn"> Submit </button>
				</form>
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
	select {
		min-width: 36.25rem !important;
		padding: 1.063rem 1.625rem !important;
		appearance: none;
		background-image: url('/selectarrow.svg');
		background-position: 95%;
		background-repeat: no-repeat;
	}
	.btn {
		padding: 1.033rem 5.63rem !important;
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
		border: 0px solid white;
	}
	@media only screen and (max-width: 767px) {
		.free-services {
			padding: 0 1.31rem 1rem;
			.search-form {
				.btn {
					width: 100%;
					padding: 0.9rem 0 !important;
					font-size: var(--font-size-20) !important;
					font-weight: 600;
					margin-left: 0px !important;
				}
				select {
					padding: 0.9rem 1.63rem !important;
					min-width: 100% !important;
					margin-bottom: 0.56rem;
					font-size: var(--font-size-16);
					font-weight: 200;
				}
				padding: var(--padding-10) 0 !important;
			}
		}
		.features {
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
