<script>
	import Chevron from '$lib/components/ui/icons/Chevron.svelte';
	import Phone from '$lib/components/ui/icons/Phone.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import ReportModal from '../ReportModal.svelte';

	let isOpen = $state(false);

	let { logo, menus, phone_no } = $props();

	function toggleMenu() {
		isOpen = !isOpen;
	}

	function handleKeyDown(event) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			toggleMenu();
		}
	}

	function handleClickOutside(event) {
		const isMenuButton = event.target.closest('.menu-btn');
		if (!isMenuButton && !event.target.closest('.sidebar')) {
			isOpen = false;
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside);
		return () => document.removeEventListener('click', handleClickOutside);
	});

	onMount(() => {
		const unsubscribe = afterNavigate(() => {
			isOpen = false;
		});
		return () => unsubscribe();
	});
</script>

<header>
	<div class="flex justify-between align-center wrapper">
		<a href="/"><img src={logo} alt="Unscammed" class="logo" /></a>

		<!-- Toggle button - now fully accessible -->
		<button
			class="menu-btn"
			style={isOpen && 'position:fixed;'}
			onclick={toggleMenu}
			onkeydown={handleKeyDown}
			aria-label="Toggle menu"
			aria-expanded={isOpen}
			aria-controls="mobile-navigation"
		>
			{#if isOpen}
				<span aria-hidden="true">x</span>
			{:else}
				<img src="/menu.svg" alt="" aria-hidden="true" />
			{/if}
		</button>

		<!-- Overlay with proper ARIA role -->
		{#if isOpen}
			<div
				class="overlay"
				onclick={toggleMenu}
				onkeydown={handleKeyDown}
				role="button"
				tabindex="0"
				aria-label="Close menu"
			></div>
		{/if}

		<!-- Sidebar with proper ID for aria-controls -->
		<nav id="mobile-navigation" class="sidebar {isOpen ? 'open' : ''}" aria-hidden={!isOpen}>
			<ul class="flex align-center justify-between">
				{#each menus as item}
					<li class="font-lg">
						<a
							href={item.slug.slug}
							onclick={toggleMenu}
							onkeydown={handleKeyDown}
							class={$page.url.pathname === item.slug.slug ? 'active' : ''}
						>
							{item.label}
							{#if item.chidrens?.length}
								<Chevron size="16" />
							{/if}
						</a>
					</li>
				{/each}

				<!-- <li class="font-lg"><a href="/" onclick={toggleMenu}>Home</a></li>
				<li class="font-lg">
					<a href="/safety" onclick={toggleMenu}
						>Online Safety<img src="arrownav.svg" alt="arrow" />
					</a>
				</li>
				<li class="font-lg"><a href="/about" onclick={toggleMenu}>About Unscammed</a></li> -->
			</ul>
		</nav>

		<!-- Contact + Button -->
		<div class="flex align-center contact-container">
			<a href="tel:+18008672269" class="flex align-center font-500 font-lg contact-link">
				<Phone size="20" aria-hidden="true" />
				<span>{phone_no}</span>
			</a>
			<!-- <button class="btn btn-secondary btn-md font-300">Report a Scam Now</button> -->
			<ReportModal />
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
		padding: 0;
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
		gap: 3.5rem;
	}

	.sidebar ul li {
		font-size: 1.1rem;
	}

	.sidebar ul li a {
		color: #060606;
		text-decoration: none;
		display: flex;
		align-items: center;
		gap: 3px;
	}

	.sidebar ul li a.active {
		color: var(--blue-color);
	}

	.overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.5);
		z-index: 999;
		display: none;
	}

	.contact-container {
		gap: 1rem;
	}

	.contact-link {
		gap: 5px;
		span {
			font-weight: 600 !important;
		}
	}

	@media (max-width: 1024px) {
		.menu-btn {
			display: flex;
			justify-content: center;
			align-items: center;
		}

		.menu-btn img {
			position: absolute;
			top: 0;
			bottom: 0;
			margin: auto;
			z-index: -1;
		}

		.contact-link span {
			text-indent: -9999px;
			white-space: nowrap;
			overflow: hidden;
		}

		header {
			padding: 1.13rem;
			.wrapper {
				padding: 0 !important;
			}
		}

		.sidebar {
			display: block;
			position: fixed;
			top: 0;
			left: 0;
			width: 80%;
			max-width: 300px;
			height: 100%;
			background: #0864e4;
			color: white;
			padding: 20px;
			text-align: center;
			z-index: 1000;
			transform: translateX(-100%);
			transition: transform 0.3s ease;
			pointer-events: none;
		}

		.sidebar.open {
			transform: translateX(0);
			pointer-events: auto;
		}

		.overlay {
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

		.sidebar ul li a.active {
			color: white;
			font-weight: bold;
			text-decoration: underline;
		}

		

		.logo {
			height: 1.7rem;
			margin-left: auto;
			padding-left: 3rem;
		}
	}

	@media only screen and (min-width: 1025px) {
		.sidebar {
			display: block;
			transform: none !important;
			position: relative;
			width: auto;
			height: auto;
			background: transparent;
			padding: 0;
			pointer-events: auto;
		}

		.sidebar ul {
			flex-direction: row;
			margin-top: 0;
		}

		.overlay {
			display: none !important;
		}
	}
</style>
