<script>
	import '$lib/styles/global.css';
	import Footer from '$lib/components/layouts/Footer.svelte';
	import Header from '$lib/components/layouts/Header.svelte';
</script>

<Header />

<main>
	<slot />
</main>

<Footer />
