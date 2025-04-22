<script>
	import Chevron from '$lib/components/ui/icons/Chevron.svelte';
	import Phone from '$lib/components/ui/icons/Phone.svelte';
</script>

<header>
	<div class="flex justify-between align-center wrapper">
		<img src="logo.svg" alt="Unscammed" class="logo" />
		<input type="checkbox" id="menu-toggle" hidden />
		<label for="menu-toggle" class="menu-btn"><img src="/menu.svg" alt="menu" /></label>
		<nav class="sidebar">
			<ul class="flex align-center justify-between">
				<li class="font-lg"><a href="/">Home</a></li>
				<li class="font-lg flex align-end" style="gap: 4px;">
					Resource
					<Chevron size="18" fill="#000" />
				</li>

				<li class="font-lg"><a href="/about">About Unscammed</a></li>
			</ul>
		</nav>
		<div style="gap: 1rem;" class="flex align-center">
			<a
				href="
			tel:+18008672269
			"
				style="gap: 5px;"
				class="flex align-center font-500 font-lg"
			>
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
		cursor: pointer;
		border-radius: 5px;
		position: fixed;
		top: 18px;
        left: 18px;
		z-index: 1001;
		width: 24px;
		height: 24px;
	}
	.sidebar {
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
		header {
			padding: 1.13rem;
		}
		.menu-btn {
			display: inline-block;
		}
		.sidebar {
			display: none;
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			height: fit-content;
			background: #0864e4;
			color: white;
			padding: 20px;
			text-align: center;
			z-index: 9;
			ul {
				flex-direction: column;
				margin-top: 2.5rem;
				align-items: flex-start;
				gap: 0;
				li {
					font-size: var(--font-size-16);
                    margin: 0 0 22px;
					/* svg path{
                       fill: #fff;
					} */
					a {
						color: white;
						text-decoration: none;
					}
				}
			}
		}
		#menu-toggle:checked ~ .sidebar {
			display: block;
		}
		#menu-toggle:checked + .menu-btn::after {
			content: '✖';
			position: absolute;
			left: 0;
			background: #0864e4;
			width: 100%;
		}
		.sidebar + div a {
			text-indent: -9999px;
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
</style>
