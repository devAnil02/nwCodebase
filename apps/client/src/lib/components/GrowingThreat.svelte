<script>
	import Wrapper from './Wrapper.svelte';
	import { modalStore } from '../../stores/storeModal';
	import { tweened } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	import { onMount } from 'svelte';
	import { PUBLIC_PRODUCT_URL } from '$env/static/public';
	export let data;

	const animatedValue = tweened(0, { duration: 1000, easing: cubicOut });
	let formattedValue = '0';

	function formatNumber(num) {
		return num.toLocaleString('en-US');
	}

	let isMobile = false;

	let checkMobile = () => {
		isMobile = window.innerWidth < 767;
	};

	onMount(() => {
		checkMobile();
		window.addEventListener('resize', checkMobile);
		return () => window.removeEventListener('resize', checkMobile);
	});
	const unsubscribe = animatedValue.subscribe((value) => {
		formattedValue = formatNumber(Math.floor(value));
	});

	async function startCounterAnimation() {
		const match = data.cards[0]?.desc?.match(/\d[\d,]*/);
		if (!match) return;

		const target = parseInt(match[0].replace(/,/g, ''), 10);
		if (isNaN(target)) return;

		const ninetyFive = target - 100000;

		await animatedValue.set(ninetyFive, { duration: 1000, easing: cubicOut });

		await animatedValue.set(target, { duration: 1000 * 60 * 60 * 24, easing: cubicOut });
	}

	function lazyAnimate(node) {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					startCounterAnimation();
					observer.disconnect();
				}
			},
			{ threshold: 0.1 }
		);

		observer.observe(node);

		return {
			destroy() {
				observer.disconnect();
				unsubscribe();
			}
		};
	}
</script>

<section class="growing" use:lazyAnimate={startCounterAnimation}>
	<Wrapper>
		<div class="position-relative">
			<div class="content">
				<div class="left">
					<h3>{data.heading}</h3>
					<h5>{data.sub_heading}</h5>
					<div class="scam-btn d-none">
						<button class="btn" onclick={() => (window.location.href = '#plans')}
							>Get Protected Now</button
						>
					</div>
					<span class="phishing m-none">
						<h5>{data.cards[0]?.heading}</h5>
						<p>{formattedValue}</p>
					</span>
				</div>

				<div class="right">
					<span class="phishing d-none">
						<h5>{data.cards[0]?.heading}</h5>
						<p>{formattedValue}</p>
					</span>
					<div class="inner">
						<h6>{data.cards[1]?.heading}</h6>
						{@html data.cards[1]?.desc}
					</div>
					<div class="end m-none">
						<div class="inner">
							<h6>{data.cards[2]?.heading}</h6>
							{@html data.cards[2]?.desc}
						</div>
					</div>
				</div>
			</div>
			<img
				src={isMobile ? data.mobile_banner : data.banner_image}
				alt={data.heading || data.sub_heading}
			/>
		</div>
		<div class="scam-btn m-none">
			<button class="btn" onclick={() => (window.location.href = '#plans')}
				>Get Protected Now</button
			>
		</div>
	</Wrapper>
</section>

<style>
	.growing {
		position: relative;
		overflow: hidden;
		background-color: #fafafa;
		background-color: rgba(250, 250, 250, 0.5);
		padding-bottom: 1.5rem;
	}
	.left {
		width: 40%;
	}
	.d-none {
		display: none !important;
	}
	@media not all and (min-resolution: 0.001dpcm) {
		@supports (-webkit-appearance: none) and (stroke-color: transparent) {
			.left {
				width: 30% !important;
			}
		}
	}
	.content {
		display: -webkit-box;
		display: -moz-box;
		display: -ms-flexbox;
		display: -webkit-flex;
		display: flex;
		position: absolute;
		/* width: fit-content; */
		top: 74px;
		height: 100%;
		gap: 18%;
	}
	h3 {
		font-size: var(--font-size-40);
		color: var(--blue-color);
		font-weight: 500;
		white-space: normal;
		padding: 0.5rem;
		min-width: 300px; /* Prevent collapsing in older browsers */
		word-wrap: break-word;
		overflow-wrap: break-word;
	}
	h5 {
		font-size: var(--font-size-26);
		color: var(--dark-color);
		font-weight: 500;
		padding: 0.5rem;
	}
	.right {
		display: -webkit-box;
		display: -moz-box;
		display: -ms-flexbox;
		display: -webkit-flex;
		display: flex;
		-webkit-box-orient: vertical;
		-moz-box-orient: vertical;
		-webkit-box-direction: normal;
		-moz-box-direction: normal;
		-ms-flex-direction: column;
		flex-direction: column;
		-webkit-box-align: start;
		-moz-box-align: start;
		-ms-flex-align: start;
		align-items: flex-start;
		-webkit-box-pack: justify;
		-moz-box-pack: justify;
		-ms-flex-pack: justify;
		justify-content: space-between;
		margin-top: 3.625rem;
		width: 32%;
		position: relative;
	}
	.inner {
		-webkit-box-shadow: 0.25rem 0.25rem 0.994rem 0 rgba(8, 100, 228, 0.1);
		-moz-box-shadow: 0.25rem 0.25rem 0.994rem 0 rgba(8, 100, 228, 0.1);
		box-shadow: 0.25rem 0.25rem 0.994rem 0 rgba(8, 100, 228, 0.1);
		background-color: #dff3ff;
		border-radius: 0.625rem;
		padding: 1.3rem 2.625rem;
	}
	.inner h6 {
		font-size: var(--font-size-20);
		color: var(--blue-color);
		font-weight: 600;
	}
	.inner {
		font-size: var(--font-size-14);
		color: var(--black-color);
		font-weight: 400;
	}
	button {
		background: #0864e4 !important;
		font-size: 24px;
		font-weight: 600;
		padding: 13px 40px;
		-webkit-appearance: none;
		-moz-appearance: none;
		appearance: none;
		color: white;
		cursor: pointer;
	}
	.end {
		width: 23.063rem;
		position: absolute;
		right: -55%;
		bottom: 28%;
	}
	/* @media not all and (min-resolution: 0.001dpcm) {
		@supports (-webkit-appearance: none) and (stroke-color: transparent) {
			.end {
				right: -17% !important;
				bottom: 28%;
			}
		}
	} */

	.end .inner {
		background-color: #fff;
		padding: 0.875rem 2.625rem;
		-webkit-box-shadow: 0px 0px 22px 0px rgba(8, 100, 228, 0.27);
		-moz-box-shadow: 0px 0px 22px 0px rgba(8, 100, 228, 0.27);
		box-shadow: 0px 0px 22px 0px rgba(8, 100, 228, 0.27);
	}
	.scam-btn {
		text-align: center;
	}
	.phishing {
		-webkit-box-shadow: 0 0 23.8px 0 rgba(8, 100, 228, 0.11);
		-moz-box-shadow: 0 0 23.8px 0 rgba(8, 100, 228, 0.11);
		box-shadow: 0px 0px 23.8px 0px rgba(8, 100, 228, 0.11);
		background: #fff;
		display: inline-block;
		border-radius: 10px;
		padding: 13px 36px;
		margin-top: 1.5rem;
	}
	.phishing h5 {
		font-size: var(--font-size-20);
		font-weight: 700;
		color: #111111;
		margin-bottom: 0.5rem;
	}
	.phishing :global(p) {
		background: -webkit-linear-gradient(left, #0864e4, #c230cf);
		background: -moz-linear-gradient(left, #0864e4, #c230cf);
		background: linear-gradient(90deg, #0864e4 0%, #c230cf 100%);
		padding: 3px 34px;
		border-radius: 24px;
		color: #fff;
		font-size: 30px;
		margin: 0 auto;
		width: -moz-fit-content;
		width: -webkit-fit-content;
		width: fit-content;
	}
	.phishing p {
		background: -webkit-linear-gradient(left, #0864e4, #c230cf);
		background: -moz-linear-gradient(left, #0864e4, #c230cf);
		background: linear-gradient(90deg, #0864e4 0%, #c230cf 100%);
		padding: 3px 34px;
		border-radius: 24px;
		color: #fff;
		font-size: 30px;
		margin: 0 auto;
		width: -moz-fit-content;
		width: -webkit-fit-content;
		width: fit-content;
		-webkit-background-clip: padding-box;
		-moz-background-clip: padding-box;
		background-clip: padding-box;
		display: block !important;
	}

	@media only screen and (min-width: 600px) and (max-width: 767px) {
		.growing {
			margin-bottom: 0 !important;
			:global(.responsive) {
				padding: 0 !important;
				width: 100%;
			}
			:global(.content) {
				padding: 1rem;
			}
		}
		.phishing :global(p) {
			padding: 5px;
		}
		.phishing :global(p) {
			font-size: 14px !important;
		}
		.m-none {
			display: none !important;
		}
		.d-none {
			display: block !important;
		}
		.phishing.d-none {
			position: absolute;
			text-align: center;
			bottom: -25rem;
			padding: 0.5rem 5%;
			display: flex !important;
			align-items: center;
			flex-direction: column;
			width: fit-content;
			h5 {
				text-wrap: nowrap;
				font-size: 12px;
			}
		}
		.inner {
			max-width: 63%;
			/* margin-top: 2rem; */
			position: absolute;
			left: 0;
			top: 43px;
		}
		.growing {
			background-color: transparent;
			padding: 0 5rem 0;
			margin-bottom: 0.25rem;
		}
		h3 {
			font-size: var(--font-size-26);
			text-align: center;
			white-space: normal;
			line-height: 1.23;
		}
		h5 {
			font-size: var(--font-size-14);
			text-align: center;
			padding-left: 10%;
			padding-right: 10%;
			padding-top: 0rem;
			padding-bottom: 0rem;
		}

		button {
			font-size: var(--font-size-18);
			padding: 0.7rem 1.5rem;
			margin: 0.75rem auto;
			margin-top: 1.5rem;
			display: -webkit-box;
			display: -moz-box;
			display: -ms-flexbox;
			display: -webkit-flex;
			display: flex;
		}
		.growing {
			padding-left: 0rem !important;
			padding-right: 0rem !important;
			-webkit-box-align: center;
			-moz-box-align: center;
			-ms-flex-align: center;
			align-items: center;
			display: -webkit-box;
			display: -moz-box;
			display: -ms-flexbox;
			display: -webkit-flex;
			display: flex;
		}
		.content {
			-webkit-box-orient: vertical;
			-moz-box-orient: vertical;
			-webkit-box-direction: normal;
			-moz-box-direction: normal;
			-ms-flex-direction: column;
			flex-direction: column;
			position: relative;
			top: 0;
			gap: 0;
		}
		.content .left {
			display: -webkit-box;
			display: -moz-box;
			display: -ms-flexbox;
			display: -webkit-flex;
			display: flex;
			-webkit-box-orient: vertical;
			-moz-box-orient: vertical;
			-webkit-box-direction: normal;
			-moz-box-direction: normal;
			-ms-flex-direction: column;
			flex-direction: column;
			width: 100%;
			-webkit-box-align: center;
			-moz-box-align: center;
			-ms-flex-align: center;
			align-items: center;
		}
		.content .right {
			width: 100%;
			-webkit-box-align: start;
			-moz-box-align: start;
			-ms-flex-align: start;
			align-items: flex-start;
			position: relative;
			margin-top: 1rem;
		}
		img {
			width: 100%;
			height: 450px;
			-o-object-fit: fill;
			object-fit: fill;
			bottom: -13%;
			left: 0;
			right: 0;
			margin: auto;
		}
		.inner {
			padding: 1rem;
		}
		.inner h6 {
			font-size: var(--font-size-14);
			margin-bottom: 0.5rem;
		}

		.inner :global(p) {
			font-size: 0.75rem !important;
		}

		.end .inner {
			padding: 1rem;
			/* width: 46%; */
		}
		.end {
			max-width: 400px;
			width: 120%;
			position: absolute;
			right: -15%;
			bottom: -10rem;
			z-index: 1;
			display: block;
		}
	}
	@media only screen and (min-width: 300px) and (max-width: 599px) {
		.growing {
			margin-bottom: 0 !important;
			:global(.responsive) {
				padding: 0 !important;
				width: 100%;
			}
			:global(.content) {
				padding: 1rem;
			}
		}
		.phishing :global(p) {
			padding: 5px;
		}
		.phishing :global(p) {
			font-size: 12px !important;
		}
		.m-none {
			display: none !important;
		}
		.d-none {
			display: block !important;
		}

		.phishing.d-none {
			background-color: white !important;
			position: absolute;
			text-align: center;
			bottom: -240px;
			left: 185px;
			padding: 0.5rem 5%;
			display: flex !important;
			align-items: center;
			flex-direction: column;
			width: fit-content;
			h5 {
				text-wrap: nowrap;
				font-size: 10px;
			}
		}
		.inner {
			max-width: 63%;
			/* margin-top: 2rem; */
			position: absolute;
			left: 0;
			top: 20px;
		}
		.growing {
			background-color: transparent;
			padding: 0 5rem 0;
			margin-bottom: 0.25rem;
		}
		h3 {
			font-size: var(--font-size-26);
			text-align: center;
			white-space: normal;
			line-height: 1.23;
		}
		h5 {
			font-size: var(--font-size-14);
			text-align: center;
			padding-left: 10%;
			padding-right: 10%;
			padding-top: 0rem;
			padding-bottom: 0rem;
		}

		button {
			font-size: var(--font-size-18);
			padding: 0.7rem 1.5rem;
			margin: 0.75rem auto;
			margin-top: 1.5rem;
			display: -webkit-box;
			display: -moz-box;
			display: -ms-flexbox;
			display: -webkit-flex;
			display: flex;
		}
		.growing {
			padding-left: 0rem !important;
			padding-right: 0rem !important;
			-webkit-box-align: center;
			-moz-box-align: center;
			-ms-flex-align: center;
			align-items: center;
			display: -webkit-box;
			display: -moz-box;
			display: -ms-flexbox;
			display: -webkit-flex;
			display: flex;
		}
		.content {
			-webkit-box-orient: vertical;
			-moz-box-orient: vertical;
			-webkit-box-direction: normal;
			-moz-box-direction: normal;
			-ms-flex-direction: column;
			flex-direction: column;
			position: relative;
			top: 0;
			gap: 0;
		}
		.content .left {
			display: -webkit-box;
			display: -moz-box;
			display: -ms-flexbox;
			display: -webkit-flex;
			display: flex;
			-webkit-box-orient: vertical;
			-moz-box-orient: vertical;
			-webkit-box-direction: normal;
			-moz-box-direction: normal;
			-ms-flex-direction: column;
			flex-direction: column;
			width: 100%;
			-webkit-box-align: center;
			-moz-box-align: center;
			-ms-flex-align: center;
			align-items: center;
		}
		.content .right {
			width: 100%;
			-webkit-box-align: start;
			-moz-box-align: start;
			-ms-flex-align: start;
			align-items: flex-start;
			position: relative;
			margin-top: 1rem;
		}
		img {
			/* position: relative; */
			width: 100%;
			height: 300px;
			-o-object-fit: fill;
			object-fit: fill;
			bottom: -13%;
			left: 0;
			right: 0;
			margin: auto;
		}
		.inner {
			padding: 0.5rem;
		}
		.inner h6 {
			font-size: var(--font-size-10);
			margin-bottom: 0.5rem;
		}

		.inner :global(p) {
			font-size: 0.5rem !important;
		}

		.end .inner {
			padding: 0.5rem;
			/* width: 46%; */
		}
		.end {
			max-width: 400px;
			width: 120%;
			position: absolute;
			right: -150px;
			/* right: -40%; */
			bottom: -7rem;
			z-index: 1;
			display: block;
		}
	}
	@media only screen and (min-width: 768px) and (max-width: 1200px) {
		.phishing :global(p) {
			font-size: 22px !important;
		}
		.content {
			position: relative;
			top: 0;
			height: auto;
			gap: 3%;
			margin-bottom: -2rem;
			z-index: 2;
		}
		.content .left {
			width: 50%;
			text-align: left;
		}
		.content .left h3 {
			font-size: var(--font-size-40);
		}
		.content .left h5 {
			font-size: var(--font-size-20);
		}
		.content .right {
			width: 43%;
		}
		.content .right .inner h6 {
			font-size: var(--font-size-16) !important;
		}
		.content .end {
			width: 20rem;
			position: absolute;
			left: 33%;
			bottom: -90%;
		}
		img {
			width: 100%;
			height: auto;
			max-height: 400px;
			object-fit: contain;
			position: relative;
			z-index: 1;
			margin-top: -10rem;
			margin-bottom: 3rem;
		}
	}

	@media only screen and (min-width: 1280px) and (max-width: 1600px) {
	}
</style>
