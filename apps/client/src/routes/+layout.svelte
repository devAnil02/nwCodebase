<script>
	import '$lib/styles/global.css';
	import Footer from '$lib/components/layouts/Footer.svelte';
	import Header from '$lib/components/layouts/Header.svelte';

	import { onMount } from 'svelte';
	import ScrollToTop from '$lib/components/ScrollToTop.svelte';

	export let data;
</script>

<svelte:head>
	<title>{data.meta_title || 'Unscammed Web'}</title>
	<meta name="description" content={data.meta_description || 'Unscammed'} />

	<!-- Facebook Domain Verification -->
	<meta name="facebook-domain-verification" content={data.fb_verification_code} />
	<!-- Google Tag Manager -->
	<script>
		(function (w, d, s, l, i) {
			w[l] = w[l] || [];
			w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
			var f = d.getElementsByTagName(s)[0],
				j = d.createElement(s),
				dl = l != 'dataLayer' ? '&l=' + l : '';
			j.async = true;
			j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
			f.parentNode.insertBefore(j, f);
		})(window, document, 'script', 'dataLayer', 'GTM-PR7LTX5H');
	</script>
	<!-- End Google Tag Manager -->
</svelte:head>
<!-- Google Tag Manager (noscript) -->
<noscript
	><iframe
		title="unscammed"
		src="https://www.googletagmanager.com/ns.html?id=GTM-PR7LTX5H"
		height="0"
		width="0"
		style="display:none;visibility:hidden"
	></iframe></noscript
>
<!-- End Google Tag Manager (noscript) -->

<div class="app__container">
	<Header {...data} />

	<main>
		<slot />
	</main>
	<ScrollToTop />
	<Footer {...data} />
</div>

<style>
	.app__container {
		position: relative;
	}
</style>
