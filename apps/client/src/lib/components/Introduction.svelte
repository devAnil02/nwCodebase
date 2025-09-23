<script>
	import Wrapper from './Wrapper.svelte';
	export let data;
</script>

<Wrapper style="padding:0;">
	<section class="introduction">
		<img src={data.banner_image || data.mobile_banner} alt="girl" class="girl-image" />
		<!-- <img src={data.mobile_banner || data.banner_image} alt="girl" class="mobile-girl" /> -->
		<img src="/gtk copy.svg" alt="girl" class="mobile-girl" />
		<div class="left text-center">
			<!-- Small pre-heading -->
			<h4 class="intro-eyebrow" aria-label="Suspicious call, text, or email help">{data.heading}</h4>
			<div class="left-div">
				<!-- Primary headline for SEO -->
				<h1 class="intro-headline" style="text-wrap:balance;">
					{data.sub_heading}
				</h1>
				<!-- Subheading: Toll-free availability, important but secondary -->
				<h4 class="intro-subheading" style="text-wrap:balance;">
					{data.description}
				</h4>
			</div>
			<p class="intro-description">{data.bottom_description}</p>

			{#if data.bullet_point_1 || data.bullet_point_2 || data.bullet_point_3}
				<ul class="intro-features">
					{#if data.bullet_point_1}
						<li>{data.bullet_point_1}</li>
					{/if}
					{#if data.bullet_point_2}
						<li>{data.bullet_point_2}</li>
					{/if}
					{#if data.bullet_point_3}
						<li>{data.bullet_point_3}</li>
					{/if}
				</ul>
			{/if}

			<!-- JSON-LD ContactPoint for SEO -->
			<script type="application/ld+json">
				{JSON.stringify({
					'@context': 'https://schema.org',
					'@type': 'Organization',
					'name': 'Unscammed',
					'contactPoint': [{
						'@type': 'ContactPoint',
						'telephone': data?.phone_no || '',
						'contactType': 'customer support',
						'availableLanguage': ['English'],
						'areaServed': 'US',
						'contactOption': ['TollFree']
					}]
				})}
			</script>
		</div>
		<div class="right">
			<div class="content">
				<h6>{data.intro_card.heading}</h6>
				<h3>{data.intro_card.sub_heading}</h3>
				<p>{data.intro_card.description}</p>
				<a href={`tel:${data.phone_no}`}>
					<img src="phone-calling.svg" alt="call" class="img_call" />
					Talk to unscamy
				</a>
				<p>{data.intro_card.bottom_description}</p>
			</div>
			<div class="elephantimg">
				<img
					src={data.intro_card.banner_image}
					alt={data.intro_card.heading || data.intro_card.sub_heading}
					class="w-100"
				/>
			</div>
		</div>
	</section>
</Wrapper>

<style>
	.introduction {
		/* border: 1px solid red; */
		padding: 3.88rem 0 5.63rem 10.81rem;
		display: grid;
		grid-template-columns: auto auto;
		position: relative;
		align-items: center;
	}
	.girl-image {
		position: absolute;
		bottom: 0;
		left: 5px;
		z-index: 1;
	}
	.left,
	.content {
		z-index: 2;
		position: relative;
	}
	.content {
		max-width: 42%;
	}
	.left {
		padding-inline: 0.5rem;
	}
	h3 {
		font-size: var(--font-size-50);
		color: var(--blue-color);
		font-weight: 500;
	}
	h5 {
		font-size: var(--font-size-22);
		color: var(--black-color);
		font-weight: 400;
	}
	h6 {
		font-size: var(--font-size-20);
		color: var(--black-color);
		font-weight: 400;
	}
	.left div span {
		color: rgba(8, 100, 228, 1);
		font-size: var(--font-size-40);
		font-weight: 700;
		display: block;
		width: 100%;
	}
	.left p {
		font-size: var(--font-size-16);
		color: var(--light-gray);
		margin-top: 0.94rem;
	}
	.right p {
		color: #111111;
	}
	.left h5:first-of-type {
		padding-inline: 13%;
		line-height: 1.5;
	}
	.right {
		background-image: url('/bg-introduce.png');
		background-position: center;
		background-size: cover;
		background-repeat: no-repeat;
		display: flex;
		/*flex-wrap: wrap;*/
		align-items: center;
		padding: 2.81rem 0 0.94rem 2.81rem;
		border-radius: 2.25rem;
	}
	.mobile-girl {
		display: none;
	}
	.right p {
		margin-top: 0;
	}
	.right a {
		background-color: var(--primary-color);
		color: var(--white-color);
		font-size: var(--font-size-20);
		padding: 0.94rem 18px;
		font-weight: 600;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 1.63rem 0 0.94rem;
		border-radius: 1.69rem;
	}

	.elephantimg {
		z-index: 20;
		margin-left: -0.75rem;
		width: 60%;
	}

	@media only screen and (max-width: 767px) {
		.introduction {
			padding: 4.38rem 1rem;
			grid-template-columns: auto;
			gap: 0.5rem;
		}
		.content {
			max-width: fit-content;
		}
		h5 {
			font-size: var(--font-size-16);
			padding-inline: 0;
			line-height: 1.5;
		}
		.left div span {
			font-size: var(--font-size-22);
		}
		.left p {
			font-size: 0.63rem;
			margin-top: 0.4rem;
		}
		.left {
			padding: 0 0 3rem 5rem;
		}
		.intro-features {
			padding-inline: 0;
		}
		.intro-features li {
			font-size: 0.63rem;
		}
		.girl-image {
			display: none;
		}
		.mobile-girl {
			display: block;
			position: absolute;
			top: 5.6%;
			/* width: 43%; */
			left: 3%;
		}
		/* margin-left: 21%;
        width: 113%;
        max-width: 240px; */
		.left h5:first-of-type {
			padding-inline: 0;

			margin-bottom: 0.6rem;
		}
		h6 {
			font-size: var(--font-size-14);
		}
		h3 {
			font-size: var(--font-size-30);
		}
		.right {
			padding: 1rem 0 1rem 1.19rem;
			border-radius: 1.25rem;
		}
		.right a {
			font-size: var(--font-size-14);
			padding: 0.38rem;
			font-weight: 600;
			margin: 0.56rem 0 0.38rem;
			width: fit-content;
			position: relative;
		}
		.right p {
			font-size: var(--font-size-12);
		}
		.right .content {
			width: 55%;
			padding-bottom: 2.56rem;
		}
		.right p + a + p {
			font-size: 0.5rem;
		}
		.right a img {
			width: 13px;
			padding-right: 0.14rem;
		}
		.elephantimg {
			margin-left: -1.5rem;
			width: 48%;
		}
	}
	@media only screen and (min-width: 320px) and (max-width: 400px) {
		.elephantimg {
			margin-left: -8% !important;
			max-width: 120px !important;
		}
	}

	@media only screen and (min-width: 1024px) and (max-width: 1400px) {
		.elephantimg {
			width: 50%;
		}
	}
	@media only screen and (min-width: 768px) and (max-width: 1100px) {
		.elephantimg {
			width: 55%;
		}
		.girl-image {
			bottom: 18px;
			z-index: 1;
			width: 88%;
		}
		h5 {
			font-size: 30px;
		}
	}

	@media only screen and (max-width: 520px) {
		/* .mobile-girl {
			width:40%;
		} */
		.introduction {
			padding: 2rem 1rem;
		}

		.mobile-girl {
			display: block;
			position: absolute;
			top: -0.5%;
			/* width: 63%; */
			width: 270px;
			left: 5%;
		}
		.elephantimg {
			margin-left: -14%;
			width: 45%;
		}
		.w-100 {
			width: 135%;
			max-width: 240px;
		}
		.left {
			margin-top: 2rem;
			padding: 0 0 3rem 4rem;
		}
		.mobile-girl {
			margin-top: 2rem;
		}
		h6 {
			font-size: 16px;
			color: #111111;
			font-weight: 400;
		}
		.left-div div {
			font-size: 12px;
			font-weight: 400;
			padding-left: 2rem;
			padding-right: 1.75rem;
			line-height: 1.5;
		}
		.left-div {
			span {
				text-wrap: balance;
			}
		}
		.left h5:first-of-type {
			line-height: 1.5;
			letter-spacing: -0.2px !important;
		}
		.left div span {
			font-size: var(--font-size-22);
			/* width: 100%;	 */
			letter-spacing: -0.8px;
			line-height: 1.2;
		}
	}

	@media only screen and (min-width: 700px) and (max-width: 900px) {
		.mobile-girl {
			display: none;
		}
		.girl-image {
			display: block;

			width: 90%;
			top: 18px;
		}
		.introduction {
			grid-template-columns: auto auto;
			padding: 1.38rem 1rem 0;
		}
		.elephantimg img {
			padding-top: 0;
			margin-left: 18px;
		}
	}

	@media only screen and (min-width: 1024px) and (max-width: 1300px) {
		.left {
			div {
				font-size: var(--font-size-16) !important;
				span {
					font-size: var(--font-size-34);
				}
			}
		}
		.right {
			h3 {
				font-size: var(--font-size-34);
			}
		}
	}
	@media only screen and (min-width: 768px) and (max-width: 900px) {
		.left {
			div {
				font-size: 14px !important;
				span {
					font-size: var(--font-size-26) !important;
				}
			}
			p {
				font-size: var(--font-size-12);
			}
		}
		.right {
			padding: 0.81rem 0 0.94rem 0.81rem;
			h3 {
				font-size: var(--font-size-26);
			}
			a {
				font-size: var(--font-size-14);
				margin: 1.63rem 0 0.94rem;
				width: 77%;
			}
			.elephantimg {
				width: 39%;
				margin-left: -28px;
			}
		}
		.introduction {
			padding: 1.38rem 1rem 0 4rem;
		}
	}
	@media only screen and (min-width: 901px) and (max-width: 1023px) {
		.left {
			div {
				font-size: var(--font-size-16) !important;
				span {
					font-size: var(--font-size-30);
				}
			}
		}
		.right {
			padding: 1rem 0 1rem 1rem;
			h3 {
				font-size: var(--font-size-34);
			}
		}
		.girl-image {
			bottom: 25px;
			width: 92%;
		}
		.elephantimg {
			width: 36%;
		}
	}

	/* New semantic styles */
	.intro-eyebrow {
		font-size: var(--font-size-16);
		color: var(--black-color);
		margin: 0 0 0.5rem 0;
	}
	.intro-headline {
		font-size: clamp(28px, 3.6vw, 48px);
		color: var(--blue-color);
		font-weight: 600;
		margin: 0;
	}
	.intro-subheading {
		font-size: clamp(16px, 2.2vw, 22px);
		color: var(--black-color);
		font-weight: 400;
		margin: 0.35rem 0 0;
	}
	.intro-description {
		font-size: var(--font-size-16);
		color: var(--light-gray);
		margin-top: 0.94rem;
	}
	.intro-features {
		list-style: none;
		padding: 0;
		margin: 0.5rem 0 0 0;
		padding-inline: 13%;
	}
	.intro-features li {
		font-size: var(--font-size-16);
		color: var(--light-gray);
		margin-bottom: 0.4rem;
		position: relative;
		padding-left: 1.2rem;
		text-align: left;
	}
	.intro-features li::before {
		content: '✓';
		color: var(--blue-color);
		font-weight: bold;
		position: absolute;
		left: 0;
		top: 0;
		line-height: 1.6;
	}
	.intro-call {
		margin-top: 0.75rem;
	}
	.intro-call-link {
		color: var(--blue-color);
		font-weight: 700;
		text-decoration: none;
	}
	.intro-call-link:hover {
		text-decoration: underline;
	}

	/* breathing space between left and right blocks on mobile */
	@media only screen and (max-width: 767px) {
		.left {
			margin-bottom: 1.25rem;
		}
	}

	/* Screen-reader only utility */
	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}

	/* Generic, consolidated breakpoints */
	/* Mobile (<= 767px) is already handled above; keeping a tiny safeguard here */
	@media only screen and (max-width: 767px) {
		/* Ensure single-column layout and breathing space */
		.introduction {
			grid-template-columns: auto;
			gap: 0.5rem;
		}
	}

	/* Tablet (768px – 1024px): provide a sane default that complements existing ranges */
	@media only screen and (min-width: 768px) and (max-width: 1024px) {
		.introduction {
			grid-template-columns: 1fr 1fr;
			padding: 2.5rem 2rem 5rem 4rem;
			align-items: center;
			/*	gap: 1.5rem; */
		}
		.content {
			max-width: 48%;
		}
		.intro-headline {
			font-size: clamp(26px, 3.2vw, 40px);
			line-height: 1.25;
		}
		.intro-subheading {
			font-size: clamp(15px, 2vw, 20px);
			line-height: 1.4;
		}
		.right {
			padding: 1.25rem 0 1rem 1.25rem;
			border-radius: 1.5rem;
		}
	}

	/* Desktop (>= 1025px): reaffirm base layout without altering look */
	@media only screen and (min-width: 1025px) {
		.introduction {
			/* Mirror base values to make intent explicit for desktop */
			padding: 3.88rem 0 5.63rem 10.81rem;
			grid-template-columns: auto auto;
		}
		.content {
			max-width: 42%;
		}
	}
</style>
