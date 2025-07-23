<script>
	import '$lib/styles/global.css';
	import Footer from '$lib/components/layouts/Footer.svelte';
	import Header from '$lib/components/layouts/Header.svelte';

	import { onMount } from 'svelte';

	export let data;
</script>

<svelte:head>
  <title>{data.meta_title || "Unscammed Web"}</title>
  <meta name="description" content={data.meta_description || "Unscammed"} />
  
  <!-- Facebook Domain Verification -->
  <meta name="facebook-domain-verification" content={data.fb_verification_code} />
</svelte:head>
<div class="app__container">
	
	<Header {...data} />

	<main>
		<slot />
	</main>

	<Footer {...data} />

</div>

<style>
	.app__container {
		position: relative;
	}
</style>
