<script>
	import Wrapper from './Wrapper.svelte';
	import { modalStore } from '../../stores/storeModal';
	import { tweened } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	export let data;

	const animatedValue = tweened(0, { duration: 1000, easing: cubicOut });
	let formattedValue = '0';

	function formatNumber(num) {
		return num.toLocaleString('en-US');
	}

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
					<span class="phishing">
						<h5>{data.cards[0]?.heading}</h5>
						<p>{formattedValue}</p>
					</span>
				</div>

				<div class="right">
					<div class="inner">
						<h6>{data.cards[1]?.heading}</h6>
						{@html data.cards[1]?.desc}
					</div>
					<div class="end">
						<div class="inner">
							<h6>{data.cards[2]?.heading}</h6>
							{@html data.cards[2]?.desc}
						</div>
					</div>
				</div>
			</div>
			<img src={data.banner_image} alt={data.heading || data.sub_heading} />

		</div>
		<div class="scam-btn">
			<button class="btn" on:click={modalStore.toggleModal()}>Get Protected Now</button>
		</div>
	</Wrapper>
</section>

<style>
	.growing {
		position: relative;
		overflow: hidden;
		background-color: #fafafa80;
		background-color: rgba(250, 250, 250, 0.5);
		padding-bottom: 5.375rem;
	}
	.left {
		width: 40%;
	}
	.content {
		display: -webkit-box;
		display: -ms-flexbox;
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
		text-wrap: nowrap;
		padding: 0.5rem;
		min-width: 300px; /* Prevent collapsing in older browsers */
	}
	h5 {
		font-size: var(--font-size-26);
		color: var(--dark-color);
		font-weight: 500;
		padding: 0.5rem;
	}
	.right {
		display: -webkit-box;
		display: -ms-flexbox;
		display: flex;
		-webkit-box-orient: vertical;
		-webkit-box-direction: normal;
		-ms-flex-direction: column;
		flex-direction: column;
		-webkit-box-align: start;
		-ms-flex-align: start;
		align-items: flex-start;
		-webkit-box-pack: justify;
		-ms-flex-pack: justify;
		justify-content: space-between;
		margin-top: 3.625rem;
		width: 32%;
		position: relative;
	}
	.inner {
		-webkit-box-shadow: 0.25rem 0.25rem 0.994rem 0 rgba(8, 100, 228, 0.1);
		box-shadow: 0.25rem 0.25rem 0.994rem 0 #0864e41a;
		background-color: #dff3ff;
		border-radius: 0.625rem;
		padding: 1.3rem 2.625rem;
	}
	.inner h6 {
		font-size: var(--font-size-20);
		color: var(--blue-color);
		font-weight: 600;
	}
	/* h2 {
		font-size: var(--font-size-45);
		color: var(--blue-color);
		font-weight: 700;
		margin-top: -11px;
	}
	.right .end + .inner {
		margin-bottom: 9%;
	} */
	.inner {
		font-size: var(--font-size-14);
		color: var(--black-color);
		font-weight: 400;
	}
	/* p {
		font-size: var(--font-size-18);
		color: var(--black-color);
		font-weight: 400;
	} */
	button {
		background: #0864e4 !important;
		font-size: 24px;
		font-weight: 600;
		padding: 13px 40px;
		-webkit-appearance: none;
		color: white;
		cursor: pointer;
	}
	.end {
		width: 23.063rem;
		position: absolute;
		right: -70%;
		bottom: 28%;
	}
	.end .inner {
		background-color: #fff;
		padding: 0.875rem 2.625rem;
		box-shadow: 0px 0px 22px 0px rgba(8, 100, 228, 0.27);
	}
	/* .end .inner p {
		font-size: var(--font-size-14);
	} */
	/* .end {
		p {
			span {
				color: var(--blue-color) !important;
				display: inline !important;
			}
		}
	} */
	.scam-btn {
		text-align: center;
	}
	.phishing {
		-webkit-box-shadow: 0 0 23.8px 0 rgba(8, 100, 228, 0.11);
		box-shadow: 0px 0px 23.8px 0px #0864e41c;
		background: #fff;
		display: inline-block;
		border-radius: 10px;
		padding: 13px 36px;
		margin-top: 0.8rem;
		h5 {
			font-size: var(--font-size-20);
			font-weight: 700;
			color: #111111;
			margin-bottom: 0.5rem;
		}
		:global(p) {
			background: -webkit-gradient(linear, left top, right top, from(#0864e4), to(#c230cf));
			background: linear-gradient(90deg, #0864e4 0%, #c230cf 100%);
			padding: 3px 34px;
			border-radius: 24px;
			color: #fff;
			font-size: 30px;
			margin: 0 auto;
			width: fit-content;
		}
	}
	.phishing p {
		/* Webkit prefix first for older Safari versions */
		background: -webkit-linear-gradient(left, #0864e4, #c230cf);
		background: linear-gradient(90deg, #0864e4 0%, #c230cf 100%);
		padding: 3px 34px;
		border-radius: 24px;
		color: #fff;
		font-size: 30px;
		margin: 0 auto;
		width: -webkit-fit-content;
		width: -moz-fit-content;
		width: fit-content;
		
		/* Additional Safari-specific fixes */
		-webkit-background-clip: padding-box;
		background-clip: padding-box;
		display: inline-block; /* Helps with width: fit-content in Safari */
	}

	@media only screen and (max-width: 767px) {
		.phishing {
			:global(p) {
				padding: 5px 34px;
			}
		}
		.phishing :global(p) {
			font-size: 18px !important;
		}
		.growing {
			background-color: transparent;
			padding: 0 5rem 0;
			margin-bottom: 0.25rem;
		}
		h3 {
			font-size: var(--font-size-26);
			text-align: center;
			text-wrap: wrap;
			line-height: 1.23;
		}
		h5 {
			font-size: var(--font-size-14);
			text-align: center;
			padding-inline: 10%;
			padding: 0rem;
		}

		button {
			font-size: var(--font-size-18);
			padding: 0.7rem 1.5rem;
			margin: 0.75rem auto;
			margin-top: 1.5rem;
			display: flex;
		}
		.growing {
			padding-inline: 0rem !important;
			align-items: center;
			display: flex;
		}
		.content {
			/* display: grid; */
			/* width: 100%; */
			/* grid-template-columns: auto; */
			-webkit-box-orient: vertical;
			-webkit-box-direction: normal;
			-ms-flex-direction: column;
			flex-direction: column;
			position: relative;
			top: 0;
			gap: 0;
			.left {
				display: flex;
				flex-direction: column;
				width: 100%;
				align-items: center;
			}
			.right {
				width: 100%;
				align-items: flex-start;
				position: relative;
				margin-top: 1rem;
			}
		}
		img {
			width: 100%;
			height: 100%;
			object-fit: contain;
			/* position: absolute; */
			bottom: -13%;
			left: 0;
			right: 0;
			margin: auto;
			/* display: none; */
		}
		.inner {
			padding: 1rem;
			h6 {
				font-size: var(--font-size-14);
				margin-bottom: 0.5rem;
			}

			 :global(p) {
				font-size: 0.75rem !important;
			}
		}
		
		.end .inner {
			padding: 0.5rem 0.44rem;
			width: 46%;
		}
		.end {
			width: 23.063rem;
			position: absolute;
			right: -20.5rem;
			bottom: 29%;
			z-index: 1;
			display: none;
		}
	}

	@media only screen and (min-width: 768px) and (max-width: 1200px) {
		.phishing :global(p) {
			font-size: 22px !important;
		}
		.content {
			gap: 3%;
			height: fit-content;
			.left {
				width: 100%;
				text-align: center;
				h3 {
					font-size: var(--font-size-26);
				}
				h5 {
					font-size: var(--font-size-18);
				}
				/* button {
					font-size: 19px;
					margin-top: 40px;
				} */
			}
			.right {
				width: 43%;
				.inner {
					h6 {
						font-size: var(--font-size-16) !important;
					}

					/* h2 {
						font-size: var(--font-size-22);
					} */
				}
			}
			.end {
				right: -128% !important;
				/* right: -70%; */
				/* bottom: 45%; */
				bottom: 0;
			}
		}
	}

	@media only screen and (min-width: 1280px) and (max-width: 1600px) {
		.end {
			right: -47% !important;
		}
	}
	@media only screen and (min-width: 991px) and (max-width: 1279px) {
		.end {
			right: -24% !important;
		}
	}
</style>
