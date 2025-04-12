<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
</script>

<section class="about-us">
	<!-- What tag should we use for breadcrumb navigation -->
	<nav aria-label="breadcrumb" class="breadcrumb">
		<ol>
			<li><a href="/">Home</a></li>
			<li><img src="/arrow-down.svg" alt="Arrow" /></li>
			<li>About Us</li>
		</ol>
	</nav>
	<div class="banner">
		<h2>Verified, Trusted, Unscammed – Always.</h2>
	</div>

	<Wrapper>
		<div class="about-content">
			<h2>About Us</h2>
			<p>
				At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals
				and businesses from scams. In today’s digital world, cybercriminals use sophisticated
				tactics to deceive people, leading to significant financial losses. Our mission is to
				educate, prevent, and assist victims of online fraud.
			</p>
			<p>
				At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals
				and businesses from scams.
			</p>
		</div>

		<div class="our-mission bg-primary">
			<div class="sections-container">
				<section>
					<h2 class="title">About Us</h2>
					<h4>Stay Safe. Stay Aware. Stay UNSCAMMED.</h4>
					<p>
						At UNSCAM, our mission is to protect individuals and businesses from online financial
						fraud by providing awareness, solutions, and support. Our goal is to create a scam-free
						digital world where individuals and businesses can transact with confidence and
						security.
					</p>
				</section>
				<img src="/target-icon.svg" alt="Target Icon" />
			</div>
		</div>
		<h2 class="center font-400 text-blue">What We Do</h2>
		<p class="center">Our process will help you to get out</p>
		<div class="what-we-do"></div>
	</Wrapper>
</section>

<style>
	.about-us {
		.breadcrumb {
			background-color: var(--blue-color);
			text-align: center;
			padding: clamp(0.6rem, 3vw, 0.8rem);
			position: relative;

			ol {
				list-style-type: none;
				padding: 0;
				margin: 0;
			}

			li {
				display: inline-block;
				margin-right: 10px;
				color: var(--white-color);
			}

			li:nth-child(2) {
				vertical-align: middle;
			}
		}

		.banner {
			width: 100%;
			height: 350px;
			background:
				linear-gradient(90deg, #000000 3.7%, rgba(0, 0, 0, 0) 49.52%, #000000 97.6%),
				url('/portrait-young.svg');
			background-size: cover;
			background-position: center;

			display: flex;
			justify-content: center;
			align-items: center;

			h2 {
				color: var(--white-color);
				font-size: 2rem;
				text-align: center;
				padding: var(--padding-20);
				max-width: 90%;
			}
		}

		.about-content {
			padding-block: var(--padding-30);
			max-width: 80%;
			display: grid;
			place-self: center;
			text-align: center;
			color: var(--dark-color);
			h2 {
				color: var(--blue-color);
				font-weight: normal;
			}
		}

		.our-mission {
			display: grid;
			place-items: center;
			gap: 2rem;

			padding-block: clamp(2rem, 2vw, 3rem);
			margin-bottom: 2rem;
			border-radius: 25px;

			.sections-container {
				width: 80%;
				color: var(--white-color);

				display: flex;
				justify-content: space-evenly;
				align-items: center;
				gap: 2rem;

				h2,
				h4,
				p {
					font-weight: normal;
				}

				h4 {
					font-size: 1.3rem;
				}

				p {
					margin-top: 0.5rem;
					font-size: 0.9rem;
				}
			}
		}
	}
</style>
