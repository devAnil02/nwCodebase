<script>
	import Chevron from '$lib/components/ui/icons/Chevron.svelte';
	import Phone from '$lib/components/ui/icons/Phone.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { afterNavigate, goto } from '$app/navigation';
	import ReportModal from '../ReportModal.svelte';
	import { modalStore } from '../../../stores/storeModal';

	let isOpen = $state(false);
	let scrolled = $state(false);
	let openDropdownId = $state(null);
	let modalState;

	const unsubscribe = modalStore.subscribe((state) => {
		modalState = state;
	});

	$effect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
	});

	let { logo, menus, phone_no, scam_types, currency_types } = $props();
	function toggleMenu() {
		isOpen = !isOpen;
		openDropdownId = null; // Close any open dropdowns when menu toggles
	}

	function toggleDropdown(id, event) {
		event.preventDefault();
		event.stopPropagation();
		openDropdownId = openDropdownId === id ? null : id;
	}

	function closeDropdowns() {
		openDropdownId = null;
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
			closeDropdowns();
		}
	}

	function handleDropdownKeyDown(event, item) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			toggleDropdown(item.id, event);
		} else if (event.key === 'Escape') {
			closeDropdowns();
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside);
		return () => document.removeEventListener('click', handleClickOutside);
	});

	onMount(() => {
		const unsubscribe = afterNavigate(() => {
			isOpen = false;
			closeDropdowns();
		});
		return () => unsubscribe();
	});

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 10;
		};

		window.addEventListener('scroll', handleScroll);
		handleScroll(); // initial check

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	});

	function scrollToTop(e) {
		e.preventDefault();
		if (window.location.pathname !== '/') {
			goto('/');
		} else {
			window.scrollTo({
				top: 0,
				behavior: 'smooth'
			});
		}
	}
</script>

<header class:scrolled>
	<div class="flex justify-between align-center wrapper">
		<a href="/" onclick={scrollToTop}>
			<!-- <img src={logo} alt="Unscammed" class="logo" /> -->
			<img src="/logo2.png" alt="Unscammed" class="logo" />
		</a>

		<!-- Toggle button - now fully accessible -->
		<!-- <button
			class="menu-btn"
			style={isOpen && 'position:fixed;'}
			onclick={toggleMenu}
			onkeydown={handleKeyDown}
			aria-label="Toggle menu"
			aria-expanded={isOpen}
			aria-controls="mobile-navigation"
		>
			{#if !isOpen}
				<img src="/menu.svg" alt="" aria-hidden="true" />

			{/if}
		</button> -->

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
		<nav id="mobile-navigation" class="sidebar {isOpen ? 'open' : ''}">
			<div class="header">
				<a href="/">
					<!-- <img src={logo} alt="Unscammed" class="logo" /> -->
					<img src="/logo2.png" alt="Unscammed" class="logo" />
				</a>
				<button class="close-btn" onclick={toggleMenu}><span aria-hidden="true">X</span></button>
			</div>
			<ul class="flex align-center justify-between">
				{#each menus as item}
					<li class="font-lg nav-item {item.childrens?.length ? 'has-dropdown' : ''}">
						{#if item.childrens?.length}
							<div
								class="dropdown-trigger"
								onclick={(e) => toggleDropdown(item.id, e)}
								onkeydown={(e) => handleDropdownKeyDown(e, item)}
								tabindex="0"
								role="button"
								aria-haspopup="true"
								aria-expanded={openDropdownId === item.id}
							>
								<span>{item.label}</span>
								<Chevron size="16" class={openDropdownId === item.id ? 'rotated' : ''} />
							</div>
							{#if openDropdownId === item.id}
								<ul class="dropdown-menu" role="menu">
									{#each item.childrens as child}
										<li role="none">
											<a
												href={child?.slug?.slug ||
													child?.slug ||
													(child.label === 'Scam Sensei' ? '/scam-sensei' : '/')}
												onclick={toggleMenu}
												class={$page.url.pathname === child.slug?.slug ? 'active' : ''}
												role="menuitem"
											>
												{child.label}
											</a>
										</li>
									{/each}
								</ul>
							{/if}
						{:else}
							<a
								href={item.slug?.slug || '#'}
								onclick={toggleMenu}
								class={$page.url.pathname === item.slug?.slug ? 'active' : ''}
							>
								{item.label}
							</a>
						{/if}
					</li>
				{/each}
				<!-- <li class="font-lg">
					<a
						href="scam-sensei"
						onclick={toggleMenu}
						onkeydown={handleKeyDown}
						class={$page.url.pathname === '/scam-sensei' ? 'active' : ''}
					>
						Scam Sensei
					</a>
				</li> -->
			</ul>
			<button class="btn" onclick={modalStore.toggleModal}>Get Protected Now</button>
		</nav>
		<!-- <button
			class="menu-btn"
			style={isOpen && 'position:fixed;'}
			onclick={toggleMenu}
			onkeydown={handleKeyDown}
			aria-label="Toggle menu"
			aria-expanded={isOpen}
			aria-controls="mobile-navigation"
		>
			{#if !isOpen}
				<img src="/menu.svg" alt="" aria-hidden="true" />

			{/if}
		</button> -->
		<!-- Contact + Button -->
		<div class="flex align-center contact-container">
			<a href="tel:+18668672269" class="flex align-center font-500 font-lg contact-link">
				<Phone size="20" />
				<span>{phone_no}</span>
			</a>
			<button
				class="menu-btn"
				onclick={toggleMenu}
				onkeydown={handleKeyDown}
				aria-label="Toggle menu"
				aria-expanded={isOpen}
				aria-controls="mobile-navigation"
			>
				<!-- {#if !isOpen} -->
				<img src="/menu.svg" alt="" aria-hidden="true" />
				<!-- {:else} -->
				<!-- <span aria-hidden="true">x</span> -->
				<!-- {/if} -->
			</button>

			<ReportModal data={{ scam_types, currency_types }} />
		</div>
	</div>
</header>

<style>
	/* Logo styling - responsive */
	.logo {
		height: 2.75rem;
		width: auto;
		max-width: 220px;
		object-fit: contain;
		transition: height 0.3s ease;
	}

	.menu-btn {
		display: none;
		background: #0864e4;
		color: white;
		border: none;
		border-radius: 5px;
		/* z-index: 1001; */
		width: 40px;
		height: 40px;
		cursor: pointer;
		/* position: absolute;
		top: 11px;
		left: 18px; */
		font-size: 24px;
		padding: 0;
	}
	.menu-btn img {
		position: relative;
		pointer-events: none;
	}

	.close-btn {
		display: none;
	}

	.sidebar {
		display: none;
		position: relative;
		background: transparent;
		width: auto;
		padding: 10px;

		.logo {
			display: none;
		}
		.btn {
			display: none;
		}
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
	.has-dropdown {
		position: relative;
	}

	.dropdown-trigger {
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 4px;
		color: #060606;
		text-decoration: none;
		border: none;
		outline: none;
		:global(svg) {
			outline: none !important;
			border: none !important;
		}
	}

	.dropdown-trigger:hover {
		color: var(--blue-color);
	}

	.dropdown-menu {
		display: flex;
		position: absolute;
		top: 130%;
		flex-direction: column;
		left: 0;
		gap: 0 !important;
		display: flex;
		background: white;
		min-width: 200px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		border-radius: 4px;
		padding: 0.5rem 0;
		z-index: 100;
		display: none;
		border-radius: 10px;
		overflow: hidden;
	}

	.dropdown-menu li {
		padding: 0;
		margin: 0;
	}

	.dropdown-menu a {
		display: block;
		padding: 0.5rem 1rem;
		color: #333;
		text-decoration: none;
		white-space: nowrap;
		font-size: 1rem;
	}

	.dropdown-menu a:hover {
		background: #f5f5f5;
	}

	:global(.rotated) {
		transform: rotate(180deg);
		transition: transform 0.2s ease;
	}

	/* Responsive logo sizing */
	@media (max-width: 1200px) {
		.logo {
			height: 2.42rem;
			max-width: 198px;
		}
	}

	@media (max-width: 1025px) {
		.logo {
			height: 2.2rem;
			max-width: 176px;
		}

		.menu-btn {
			display: flex;
			justify-content: center;
			align-items: center;
		}

		.menu-btn img {
			position: relative;
			height: 24px;
			width: 24px;
			/* top: 0;
			bottom: 0;
			margin: auto; */
			/* z-index: -1; */
		}

		.close-btn {
			display: block;
			background: transparent;
			border: none;
			color: black;
			font-size: 1rem;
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
		.dropdown-menu {
			position: relative !important;
			margin-top: 0 !important;
			box-shadow: none !important;
			border: none;
			gap: 0 !important;

			li {
				margin: 0 !important;
				padding: 0 !important;
				a {
					font-size: 0.9rem;
				}
			}
		}

		.sidebar {
			display: block;
			position: fixed;
			top: 0;
			right: 0;
			width: 100%;
			max-width: 220px;
			height: 350px;
			background: white;
			color: black;
			padding: 20px 0;
			text-align: center;
			z-index: 1000;
			transform: translateX(100%);
			transition: transform 0.3s ease;
			pointer-events: none;
			border-bottom-left-radius: 1rem;

			.header {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding-bottom: 1rem;
				padding: 0 20px;
				padding-bottom: 10px;
				border-bottom: 1px solid var(--bg-model);
			}

			.logo {
				display: block;
				height: 1.7rem;
				padding-left: 0;
			}

			.btn {
				display: flex;
				position: absolute;
				bottom: 5%;
				font-size: var(--font-size-16);
				font-weight: 400;
				padding: var(--padding-10) var(--padding-20);
				background-color: var(--blue-color);
				color: white;
				margin-inline: 20px;
				margin-top: 2rem;
				border: none;
			}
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
			margin-top: 2rem;
			align-items: flex-start;
			gap: 0;
		}

		.sidebar ul li {
			padding-inline: 20px;
			font-size: var(--font-size-16);
			/* border-bottom: 1px solid var(--border-color); */
			margin: 0 0 17px;
			padding-bottom: 5px;
			width: 100%;
		}

		/* .sidebar ul li a {
			color: inherit;
			text-decoration: none;
		} */

		.sidebar ul li a.active {
			color: #0864e4;
			font-weight: bold;
		}

		.logo {
			height: 1.7rem;
			margin-left: auto;
			/* padding-left: 3rem; */
		}
	}

	/* Tablet logo sizing aligned with footer */
	@media only screen and (min-width: 769px) and (max-width: 1025px) {
		.logo {
			max-width: 215px;
			height: auto;
			width: auto;
			object-fit: contain;
		}
	}

	/* Desktop logo target size */
	@media only screen and (min-width: 1026px) {
		.logo {
			width: 220px;
			height: 45px;
			max-width: 220px;
			object-fit: contain;
		}
	}

	/* Mobile logo sizing */
	@media (max-width: 768px) {
		.logo {
			max-width: 215px;
			height: auto;
			width: auto;
			object-fit: contain;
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
		.dropdown-menu {
			flex-direction: column !important;
		}

		.overlay {
			display: none !important;
		}
	}
</style>
