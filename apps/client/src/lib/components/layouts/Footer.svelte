<script>
	import Wrapper from '../Wrapper.svelte';
	import Disclaimer from '../Disclaimer.svelte';
	const IconMap = {
		Facebook: '/fb.svg',
		Instagram: '/insta.svg',
		Tiktok: '/tiktok.svg',
		Twitter:'./twitter.svg'
	};

	let {
		logo,
		email,
		phone_no,
		footer_description,
		company_links,
		quick_links,
		social_links,
		copy_right_text,
		disclaimer_description
	} = $props();
	let showDisclaimer = $state(false);

	const toggleDisclaimer = () => {
		showDisclaimer = !showDisclaimer;
	};
</script>

<!-- social_links
: 
Array(3)
0
: 
{id: 4, platform: 'Facebook', url: '#'}
1
: 
{id: 5, platform: 'Instagram', url: '#'}
2
: 
{id: 6, platform: 'Tiktok', url: '#'} -->

<footer>
	<Wrapper>
		<section class="top">
			<img src={logo} alt="Unscammed" />

			<small>
				{footer_description}
			</small>
		</section>

		<div class="middle">
			<section class="contact-details">
				<h5>Email ID</h5>
				<p>{email}</p>
				<h5>Phone No.</h5>
				<p>{phone_no}</p>
			</section>

			<div class="footer-links">
				<h4>{company_links.heading}</h4>
				<ul>
					{#each company_links.menus || [] as item}
						<li>
							<a href={item.slug.slug}>{item.label}</a>
						</li>
					{/each}
				</ul>
			</div>
			<div class="footer-links">
				<h4>{quick_links.heading}</h4>
				<ul>
					{#each quick_links.menus || [] as item}
						<li>
							<a href={item.slug.slug}>{item.label}</a>
						</li>
					{/each}
				</ul>
			</div>
			<div class="footer-links">
				<h4>Follow Us</h4>
				<div class="social-icons">
					<!-- <a href="#">

					</a>
					<img src="/fb.svg" alt="Facebook" />
					<img src="/insta.svg" alt="Instagram" />
					<img src="/tiktok.svg" alt="TikTok" /> -->
					{#each social_links || [] as item}
						<a target="_blank" href={item.url}>
							<img src={IconMap[item.platform]} alt={item.platform} />
						</a>
					{/each}
				</div>
			</div>
		</div>
	</Wrapper>

	<button class="disclaimer_icon" onclick={toggleDisclaimer}>
		<img src="/disclaimer.svg" alt="Disclaimer Icon" />
	</button>

	<small class="bottom-para">{copy_right_text}</small>

	{#if showDisclaimer}
		<Disclaimer disclaimer_description />
	{/if}

	<p class="small_screen_disclaimer">
		<strong>Disclaimer :</strong>
		{disclaimer_description}
	</p>
</footer>

<style>
	.disclaimer_icon {
		position: sticky;
		left: 2%;
		padding: 0;
		background: none;
		border: none;
		cursor: pointer;
		z-index: 100;

		img {
			width: 60px;
			height: 60px;
		}
	}

	h4 {
		margin-bottom: 1.25rem;
	}

	.small_screen_disclaimer {
		display: none;
		padding: clamp(var(--padding-10), 3vw, var(--padding-15));
	}
	.social-icons {
		display: flex;
		gap: 1rem;
	}
	@media only screen and (max-width: 767px) {
		.disclaimer_icon {
			display: none;
		}

		.small_screen_disclaimer {
			display: block;
		}

		.top {
			img {
				max-width: 215px;
				margin: 0 auto;
			}
			small {
				font-size: 14px;
				text-align: center;
			}
		}
		h4,
		h5 {
			font-size: var(--font-size-18);
		}
		.contact-details {
			min-width: 100%;
			p {
				font-size: var(--font-size-16);
			}
		}
		.footer-links {
			min-width: 50%;
		}
		li {
			font-size: var(--font-size-16);
			font-weight: 400;
		}
	}

	h5 {
		font-size: clamp(1rem, 3vw, 1.125rem);
		font-weight: 500;
		line-height: 1.5;
	}
</style>
