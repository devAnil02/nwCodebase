<script>
	import '$lib/styles/global.css';
	import Footer from '$lib/components/layouts/Footer.svelte';
	import Header from '$lib/components/layouts/Header.svelte';
	import Disclaimer from '$lib/components/Disclaimer.svelte';

	import { onMount } from 'svelte';

	let isDisclaimerOpen = false;

	const storageKey = 'disclaimerDismissed';

	onMount(() => {
		if (localStorage.getItem(storageKey) !== 'true') {
			isDisclaimerOpen = true;
		}
	});

	function openDisclaimer() {
		isDisclaimerOpen = true;
	}

	function closeDisclaimer() {
		isDisclaimerOpen = false;
		localStorage.setItem(storageKey, 'true');
	}

	export let data;
</script>

<svelte:head>
  <title>{data.meta_title || "Default Title"}</title>
  <meta name="description" content={data.meta_description || "Default description"} />
  
  <!-- Facebook Domain Verification -->
  <meta name="facebook-domain-verification" content={data.fb_verification_code} />
</svelte:head>
<div class="app__container">
	
	<Header {...data} />

	<main>
		<slot />
	</main>

	<Footer {openDisclaimer} {...data} />

	<Disclaimer isOpen={isDisclaimerOpen} close={closeDisclaimer} />
</div>

<style>
	.app__container {
		position: relative;
	}
</style>
