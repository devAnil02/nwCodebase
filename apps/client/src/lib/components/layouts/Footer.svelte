<script>
    import Wrapper from '../Wrapper.svelte';
    import { fly } from 'svelte/transition';
    import { onMount } from 'svelte';

    const IconMap = {
        Facebook: '/fb.svg',
        Instagram: '/insta.svg',
        Tiktok: '/tiktok.svg',
        Twitter: '/twitter.svg'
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
    let initialized = $state(false);

    onMount(() => {
        // Only show disclaimer if not previously dismissed
        showDisclaimer = localStorage.getItem('disclaimerDismissed') !== 'true';
        initialized = true;
    });

    function toggleDisclaimer() {
        showDisclaimer = !showDisclaimer;
    }

    function handleClose() {
        showDisclaimer = false;
        localStorage.setItem('disclaimerDismissed', 'true');
    }
</script>

<footer>
	<Wrapper>
		<section class="top">
			<img src={logo} alt="Unscammed" />
			<small>{footer_description}</small>
		</section>

		<div class="middle">
			<section class="contact-details">
				<h5>Email ID</h5>
				<p>

					<a href={`mailto:${email}`}>{email}</a>
				</p>
				<h5>Phone No.</h5>
				<p>

					<a href={`tel:${phone_no}`}>{phone_no}</a>
				</p>
				<div class="social-icons_phone">
					{#each social_links || [] as item}
						<a target="_blank" href={item.url}>
							<img src={IconMap[item.platform]} alt={item.platform} />
						</a>
					{/each}
				</div>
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
				<h4 class="sh4">Follow Us</h4>
				<div class="social-icons">
					{#each social_links || [] as item}
						<a target="_blank" href={item.url}>
							<img src={IconMap[item.platform]} alt={item.platform} />
						</a>
					{/each}
				</div>
			</div>
		</div>
	</Wrapper>

	{#if initialized}
    <div class="disclaimer_container" class:dismissed={!showDisclaimer}>
        <div class="second-wrapper">
            <button class="disclaimer_icon" onclick={toggleDisclaimer}>
                <img src="/disclaimer.svg" alt="Disclaimer Icon" />
            </button>

            {#if showDisclaimer}
                <div class="disclaimer" transition:fly={{ y: 20, duration: 300 }}>
                    <div class="header">
                        <img src="/danger_triangle.svg" alt="Warning" class="conatct img" />
                        <h4>Disclaimer</h4>
                        <button class="close-btn" onclick={handleClose}>&times;</button>
                    </div>
                    <p>
                        The information provided on this unscammed is for general informational purposes only.
                        All content is provided in good faith; however, we make no representations or
                        warranties, express or completeness of any information.
                    </p>
                </div>
            {/if}
        </div>
    </div>
{/if}

	<small class="bottom-para">{copy_right_text}</small>

	<p class="small_screen_disclaimer">
		<strong>Disclaimer :</strong>
		{disclaimer_description}
	</p>
</footer>

<style>
	footer {
		position: relative;
	}
	.disclaimer_container {
		position: fixed;

		bottom: 6dvh;
		left: 2dvw;
		z-index: 100;
	}

	.disclaimer_container.dismissed {
		position: absolute;
		bottom: calc(5%);
		left: 2dvw;
	}

	.second-wrapper {
		position: relative;
	}
	.disclaimer {
		background-color: var(--white-color);
		position: absolute;
		bottom: 100%;
		left: 100%;
		z-index: 99;
		width: 300px;
		border-radius: 10px;
		box-shadow: 0px 0px 10px 5px #06336133;
		padding: var(--padding-15);
		border: 1px solid var(--border-color);

		display: grid;
		grid-template-rows: 2rem 1fr;
		row-gap: 0.5rem;
	}
	.disclaimer img {
		width: 24px;
		height: 24px;
	}
	.disclaimer .header {
		display: flex;
		gap: 0.8rem;
		align-items: center;
		position: relative;
	}
	.disclaimer .header h4 {
		font-size: var(--font-size-20);
		margin-bottom: 0;
		font-weight: 400;
	}
	.disclaimer .header .close-btn {
		background: none;
		border: none;
		font-size: 2rem;
		font-weight: 300;
		cursor: pointer;
		margin-left: auto;
		color: var(--light-gray);
		position: absolute;
		top: -10px;
		right: -10px;
	}
	.disclaimer p {
		font-size: var(--font-size-12);
		line-height: 20px;
	}
	.disclaimer_icon {
    position: sticky;
    left: 2%;
    padding: 0;
    background: none;
    border: none;
    cursor: pointer;
    z-index: 100;
    transition: transform 0.2s ease;
}

.disclaimer_icon:hover {
    transform: scale(1.1);
}

.disclaimer_icon:active {
    transform: scale(0.98);
}
	.disclaimer_icon img {
		width: 60px;
		height: 60px;
	}
	h4 {
		margin-bottom: 1.25rem;
	}
	h5 {
		font-size: clamp(1rem, 3vw, 1.125rem);
		font-weight: 500;
		line-height: 1.5;
	}
	.small_screen_disclaimer {
		display: none;
		padding: clamp(var(--padding-10), 3vw, var(--padding-15));
	}
	.social-icons {
		display: flex;
		align-items: center;
		gap: 1rem;
	}
	.social-icons_phone {
		display: none;
	}
	.contact-details a {
		font-size: clamp(0.875rem, 2vw, 1rem);
		font-weight: 400;
		line-height: 1.6;
		color: var(--dark-gray);
		margin-bottom: var(--padding-15);
	}

	@media only screen and (max-width: 767px) {
		.disclaimer_container {
			display: none;
		}
		.small_screen_disclaimer {
			display: block;
			font-size: 10px;
			line-height: 1.67;
		}
		.social-icons {
			display: none;
		}
		.social-icons_phone {
			display: block;
			display: flex;
			gap: 1rem;
			padding-top: 0.5rem;
			padding-bottom: 0.5rem;
			align-items: center;
		}
		.sh4 {
			display: none;
		}
		.top img {
			max-width: 215px;
			margin: 0 auto;
		}
		.top small {
			font-size: 14px;
			text-align: center;
			font-weight: 400;
			line-height: 1.86;
			border: 1px solid transparent;
		}
		h4,
		h5 {
			font-size: var(--font-size-18);
			font-weight: 500;
			color: var(--dark-gray);
		}
		.contact-details {
			min-width: 100%;
		}
		.contact-details a {
			font-size: var(--font-size-16);
			font-weight: 400;
			color: var(--dark-gray);
		}
		.footer-links {
			min-width: 50%;
		}
		li {
			font-size: var(--font-size-16);
			font-weight: 400;
			line-height: 2rem;
			color: #060606;
		}
		.middle {
			padding-bottom: 1.5rem;
		}
		.bottom-para {
			font-size: 14px;
			text-align: center;
			font-weight: 400;
			line-height: 2.14;
		}
	}
</style>
