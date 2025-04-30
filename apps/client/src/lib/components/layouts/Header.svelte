<script>
	import Chevron from '$lib/components/ui/icons/Chevron.svelte';
	import Phone from '$lib/components/ui/icons/Phone.svelte';
	import { onMount } from 'svelte';

	let isOpen = false;

	function toggleMenu() {
		isOpen = !isOpen;
	}

	function handleClickOutside(event) {
		if (!event.target.closest('.sidebar') && !event.target.closest('.menu-btn')) {
			isOpen = false;
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside);
		return () => document.removeEventListener('click', handleClickOutside);
	});
</script>

<header>
	<div class="flex justify-between align-center wrapper">
		<a href="/"><img src="logo.svg" alt="Unscammed" class="logo" /></a>

		<!-- Toggle button -->
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<button class="menu-btn" on:click={toggleMenu} aria-label="Toggle menu">
			{#if isOpen}
				✖
			{:else}
				<img src="/menu.svg" alt="menu icon" />
			{/if}
		</button>

		<!-- Sidebar -->
		<nav class="sidebar {isOpen ? 'open' : ''}">
			<ul class="flex align-center justify-between">
				<li class="font-lg"><a href="/">Home</a></li>
				<li class="font-lg flex align-end" style="gap: 4px;">
					Resource
					<Chevron size="18" fill="#000" />
				</li>
				<li class="font-lg"><a href="/about">About Unscammed</a></li>
				<li class="font-lg"><a href="/blogs">Blogs</a></li>
				<li class="font-lg"><a href="/gallery">Gallery</a></li>
			</ul>
		</nav>

		<!-- Contact + Button -->
		<div style="gap: 1rem;" class="flex align-center">
			<a href="tel:+18008672269" class="flex align-center font-500 font-lg" style="gap: 5px;">
				<Phone size="20" />
				+1 -800-UNSCAMY
			</a>
			<button class="btn btn-secondary btn-md font-300"> Report a Scam Now </button>
		</div>
	</div>
</header>

<style>
	.menu-btn {
		display: none;
		background: #0864e4;
			color: white;
			border: none;
			border-radius: 5px;
			z-index: 1001;
			width: 40px;
			height: 40px;
			cursor: pointer;
		position: absolute;
		top: 11px;
		left: 18px;
		font-size: 24px;
	}
	.sidebar {
		display: none;
		position: relative;
		background: transparent;
		width: auto;
		padding: 10px;
	}
	.sidebar ul {
		list-style: none;
		padding: 0;
		display: flex;
		gap: 20px;
	}
	.sidebar ul li {
		font-size: 18px;
	}
	.sidebar ul li a {
		color: black;
		text-decoration: none;
	}
	@media (max-width: 1024px) {
		.menu-btn img{
			position: absolute;
			top:0;
			bottom:0;
			margin:auto;
			z-index: -1;
		}
		.sidebar + div a {
			text-indent: -9999px;
		}
		header {
			padding: 1.13rem;
		}
		.menu-btn {
			display: flex;
			justify-content: center;
			align-items: center;
			
		}
		.sidebar {
			display: none;
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			background: #0864e4;
			color: white;
			padding: 20px;
			text-align: center;
			z-index: 9;
		}
		.sidebar.open {
			display: block;
		}
		.sidebar ul {
			flex-direction: column;
			margin-top: 2.5rem;
			align-items: flex-start;
			gap: 0;
		}
		.sidebar ul li {
			font-size: var(--font-size-16);
			margin: 0 0 22px;
		}
		.sidebar ul li a {
			color: white;
			text-decoration: none;
		}
		.btn-secondary {
			display: none;
		}
		.logo {
			width: 153px;
			margin: 0 auto;
			padding-left: 3rem;
		}
	}

	@media only screen and (min-width:1025px){
		.sidebar {
	display: block;
}
	}
</style>
