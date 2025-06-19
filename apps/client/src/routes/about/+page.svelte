<script>
	import '$lib/styles/home.css';
	import Wrapper from '$lib/components/Wrapper.svelte';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import Faq from '$lib/components/FAQ.svelte';
	export let message1 = 'Transaction reversed: $25000 have been returned to your account. ';
	export let message2 = 'Dear customer your problem has been resolved.';
	export let message3 = 'We record your report for the future ';

	let estimatedHeight1 = 100;

	$: estimatedHeight1 = Math.max(100, 5 + Math.ceil(message1.length / 20) * 24);

	$: svgMarkup = `
    <svg
      width="200"
      height="${estimatedHeight1}"
      viewBox="0 0 200 ${estimatedHeight1}"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 1V${estimatedHeight1 - 25}H14.1V${estimatedHeight1 - 2}L36.7 ${estimatedHeight1 - 25}H216.5V1H1Z"
        fill="black"
      />
      <path
        d="M1 1L1.4 ${(estimatedHeight1 - 25) / 2}C1.5 ${(estimatedHeight1 - 25) * 0.67} 1.5 ${(estimatedHeight1 - 25) * 0.83} 1.5 ${estimatedHeight1 - 25}L1 ${estimatedHeight1 - 25 - 0.5}H14.1H14.6V${estimatedHeight1 - 25}V${estimatedHeight1 - 2}L13.6 ${estimatedHeight1 - 2 - 0.3}L36.2 ${estimatedHeight1 - 25 - 0.5}L36.3 ${estimatedHeight1 - 25 - 0.7}H36.7C89.6 ${estimatedHeight1 - 25 - 0.8} 164.3 ${estimatedHeight1 - 25 - 1} 216.5 ${estimatedHeight1 - 25 - 0.8}L215.6 ${estimatedHeight1 - 25}L215.8 1L216.5 1.4C162.8 1.4 54.6 0.9 1 1Z"
        fill="white"
      />
      <foreignObject x="10" y="10" width="181" height="${estimatedHeight1 - 20}" >
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style="font-size: 14px; font-family: Inter, sans-serif; color: black; text-align: center; word-wrap: break-word;"
        >${message1.substr(0, 100)}</div>
      </foreignObject>
    </svg>
  `;

	let estimatedHeight2 = 100;
	$: estimatedHeight2 = Math.max(100, 5 + Math.ceil(message2.length / 20) * 24);

	$: svgMarkup2 = `
						<svg
								width="218"
								height="${estimatedHeight2}"
								viewBox="0 0 218 ${estimatedHeight2}"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
						>
								<path
										d="M180.576 0.974121V${estimatedHeight2 - 20}H169.675V${estimatedHeight2 - 1}L150.741 ${estimatedHeight2 - 20}H0.990234V0.974121H180.576Z"
										fill="white"
								/>
								<path
										d="M180.576 0.974031C180.576 ${(estimatedHeight2 - 20) / 2} 181.007 ${(estimatedHeight2 - 20) * 0.67} 181.007 ${estimatedHeight2 - 20}H180.576H169.675L170.105 ${estimatedHeight2 - 20}V${estimatedHeight2 - 1}V${estimatedHeight2 - 0.5}L169.245 ${estimatedHeight2 - 1 - 0.3}L150.311 ${estimatedHeight2 - 20 - 0.5}L150.741 ${estimatedHeight2 - 20}C106.562 ${estimatedHeight2 - 20} 44.4527 ${estimatedHeight2 - 20} 0.990633 ${estimatedHeight2 - 20}H0.273438V${estimatedHeight2 - 20 - 0.5}L0.416877 0.830591V0.256836H0.990633C45.7436 0.543714 135.823 0.687153 180.576 0.974031ZM180.576 0.974031C135.823 1.26091 45.7436 1.40435 1.13407 1.54779L1.70783 0.974031V${estimatedHeight2 - 20}L0.990633 ${estimatedHeight2 - 20 - 0.5}C44.1658 ${estimatedHeight2 - 20 - 0.5} 106.849 ${estimatedHeight2 - 20} 150.741 ${estimatedHeight2 - 20}H151.028L151.171 ${estimatedHeight2 - 20}L169.962 ${estimatedHeight2 - 0.5}L169.101 ${estimatedHeight2 - 1}V${estimatedHeight2 - 20}V${estimatedHeight2 - 20 - 0.5}H169.531H180.433L180.003 ${estimatedHeight2 - 20}C180.003 65.665 180.146 52.7555 180.146 39.846L180.576 0.974031Z"
										fill="#263238"
								/>
								<foreignObject x="10" y="10" width="160" height="${estimatedHeight2 - 20}" >
										<div
												xmlns="http://www.w3.org/1999/xhtml"
												style="font-size: 14px; font-family: Inter, sans-serif; color: black; text-align: center; word-wrap: break-word;"
										>${message2.substr(0, 100)}</div>
								</foreignObject>
						</svg>
				`;

	let estimatedHeight3 = 100;
	$: estimatedHeight3 = Math.max(80, 5 + Math.ceil(message3.length / 20) * 24);

	$: svgMarkup3 = `<svg
								width="218"
								height="${estimatedHeight3}"
								viewBox="0 0 218 ${estimatedHeight3}"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
						>
								<path
										d="M180.576 0.974121V${estimatedHeight3 - 20}H169.675V${estimatedHeight3 - 1}L150.741 ${estimatedHeight3 - 20}H0.990234V0.974121H180.576Z"
										fill="white"
								/>
								<path
										d="M180.576 0.974031C180.576 ${(estimatedHeight3 - 20) / 2} 181.007 ${(estimatedHeight3 - 20) * 0.67} 181.007 ${estimatedHeight3 - 20}H180.576H169.675L170.105 ${estimatedHeight3 - 20}V${estimatedHeight3 - 1}V${estimatedHeight3 - 0.5}L169.245 ${estimatedHeight3 - 1 - 0.3}L150.311 ${estimatedHeight3 - 20 - 0.5}L150.741 ${estimatedHeight3 - 20}C106.562 ${estimatedHeight3 - 20} 44.4527 ${estimatedHeight3 - 20} 0.990633 ${estimatedHeight3 - 20}H0.273438V${estimatedHeight3 - 20 - 0.5}L0.416877 0.830591V0.256836H0.990633C45.7436 0.543714 135.823 0.687153 180.576 0.974031ZM180.576 0.974031C135.823 1.26091 45.7436 1.40435 1.13407 1.54779L1.70783 0.974031V${estimatedHeight3 - 20}L0.990633 ${estimatedHeight3 - 20 - 0.5}C44.1658 ${estimatedHeight3 - 20 - 0.5} 106.849 ${estimatedHeight3 - 20} 150.741 ${estimatedHeight3 - 20}H151.028L151.171 ${estimatedHeight3 - 20}L169.962 ${estimatedHeight3 - 0.5}L169.101 ${estimatedHeight3 - 1}V${estimatedHeight3 - 20}V${estimatedHeight3 - 20 - 0.5}H169.531H180.433L180.003 ${estimatedHeight3 - 20}C180.003 65.665 180.146 52.7555 180.146 39.846L180.576 0.974031Z"
										fill="#263238"
								/>
								<foreignObject x="10" y="10" width="160" height="${estimatedHeight3 - 20}" >
										<div
												xmlns="http://www.w3.org/1999/xhtml"
												style="font-size: 14px; font-family: Inter, sans-serif; color: black; text-align: center; word-wrap: break-word;"
										>${message3.substr(0, 100)}</div>
								</foreignObject>
						</svg>
				`;
				export let data;
	const { about} = data;
	console.log(about,'about')
</script>

<section class="about-us">
	<!-- What tag should we use for breadcrumb navigation -->
	<!-- <nav aria-label="breadcrumb" class="breadcrumb">
		<ol>
			<li><a href="/">Home</a></li>
			<li><img src="/arrow-down.svg" alt="Arrow" /></li>
			<li>About Us</li>
		</ol>
	</nav>
	<div class="banner">
		<h2>Verified, Trusted, Unscammed – Always.</h2>
	</div> -->

	<Wrapper>
		<div class="about-inner">
			<div>
				<h2>About Us</h2>
				<p>
					At UNSCAMMED, we are committed to fighting online financial fraud and protecting
					individuals and businesses from scams. In today’s digital world, cybercriminals use
					sophisticated tactics to deceive people, leading to significant financial losses. Our
					mission is to educate, prevent, and assist victims of online fraud.
				</p>
				<h3>Verified, Trusted,<br /> Unscammed – Always.</h3>
			</div>
			<img src="aboutvector.png" alt="aboutvector" />
		</div>
		<div class="awardimg">
			<img src="awards.svg" alt="awards" />
		</div>

		<div class="our-mission bg-primary">
			<div class="sections-container">
				<section>
					<h2>Our Mission</h2>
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

		<div class="what-we-do">
			<h2 class="center font-400 text-blue">What We Do</h2>
			<p class="center">Our process will help you to get out</p>
			<div class="what-inner">
				<div class="images-illustration">
					<img src="plans-men.svg" alt="Plans Men" class="men" />
					<img src="plans-flower.svg" alt="Plans Flower" class="flower" />

					<div class="message-right">
						{@html svgMarkup}
					</div>

					<div class="message-left-1">
						{@html svgMarkup2}
					</div>

					<div class="message-left-2">
						{@html svgMarkup3}
					</div>
				</div>
				<div class="blocks">
					<div class="inner">
						<img src="/Fraud.svg" alt="Fraud" />
						<h4>Fraud Awareness & Education</h4>
						<p>
							We provide up-to-date information on the latest online scams, phishing tactics, and
							fraud prevention techniques.
						</p>
					</div>
					<div class="inner">
						<img src="/victim.svg" alt="victim" />
						<h4>Victim Assistance</h4>
						<p>
							Helping individuals and businesses take the right steps after falling prey to online
							fraud.
						</p>
					</div>
					<div class="inner">
						<img src="/privacy.svg" alt="privacy" />
						<h4>Scam Investigation & Reporting</h4>
						<p>
							Assisting in tracking and reporting fraudulent activities to the right authorities.
						</p>
					</div>
					<div class="inner">
						<img src="/security.svg" alt="security" />
						<h4>Data Security and Privacy</h4>
						<p>
							Working with cybersecurity experts, financial institutions, and law enforcement to
							create a safer digital space.
						</p>
					</div>
				</div>
			</div>
		</div>

		<div class="our-mission bg-primary our-vision">
			<div class="sections-container">
				<section>
					<h2 class="title">Our Vision</h2>
					<h4>A Future Without Fraud – Safe, Secure, and Scam-Free!</h4>
					<p>
						To build a world where online transactions are safe, transparent, and scam-free,
						empowering people to navigate the digital economy with confidence. we Work with law
						enforcement, financial institutions, and cybersecurity experts to combat online fraud
						effectively.
					</p>
				</section>
				<img src="/vision.svg" alt="vision" />
			</div>
		</div>

		<div class="about-content ceo">
			<h2>Our CEO</h2>
			<p>
				As the visionary leader of <span>UNSCAMMED</span>, <b>He</b> is dedicated to creating a
				scam-free digital world by empowering individuals and businesses with the knowledge and
				tools to fight online financial fraud. With a strong background in cybersecurity, finance,
				and consumer protection, <b>He</b> has been at the forefront of fraud prevention, working
				tirelessly to expose scams and safeguard digital transactions. Under his leadership,
				<span>UNSCAMMED</span> has grown into a trusted platform for fraud awareness, victim assistance,
				and scam reporting, collaborating with financial institutions, law enforcement agencies, and
				cybersecurity experts to combat online threats.
			</p>
		</div>
	</Wrapper>

	<FreeServices />
	<Wrapper>
		<section class="awards">
			<h2 class="title">Awards & Recognitions</h2>
			<h4>Our process will help you to get out</h4>
			<!-- <img src="/awards.png" alt="awards" /> -->
		</section>
	</Wrapper>
	<Faq />
</section>

<style>
	.about-inner {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		align-items: center;
		gap: 20px;
		padding: 1.5rem 0 4rem;
		div {
			width: 84%;
			padding-top: 11%;
			h2 {
				color: var(--blue-color);
				font-size: var(--font-size-40);
				font-weight: 500;
				margin-bottom: 1.5rem;
			}
			h3 {
				font-size: var(--font-size-30);
				margin-block: 1.5rem;
			}
		}

		img {
			/* margin-left: -13%; */
			width: 100%;
		}
	}
	.about-us {
		/* .breadcrumb {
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
				font-size: 2.25rem;
				text-align: center;
				padding: var(--padding-20);
				max-width: 90%;
			}
		} */

		.about-content {
			padding-block: var(--padding-30);
			max-width: 80%;
			margin: 0 auto;
			text-align: center;
			color: var(--dark-color);
			padding-bottom: 3.75rem;
			h2 {
				color: var(--blue-color);
				font-weight: normal;
			}
			p {
				margin-top: 1rem;
			}
			span {
				color: #0864e4;
			}
		}

		.our-mission {
			display: grid;
			place-items: center;
			gap: 2rem;

			padding-block: 4rem;
			margin-bottom: 2rem;
			margin-inline: 1rem;
			border-radius: 4rem;

			.sections-container {
				width: 80%;
				color: var(--white-color);

				display: grid;
				grid-template-columns: 2fr 1fr;

				section {
					max-width: 80%;
				}

				img {
					justify-self: end;
				}

				h2,
				h4,
				p {
					font-weight: normal;
				}

				h4 {
					font-size: var(--font-size-25);
				}

				p {
					margin-top: 0.5rem;
					font-size: 1rem;
				}
			}
		}
	}
	.images-illustration {
		position: relative;
		min-width: clamp(520px, 5vw, 540px);
		align-self: end;
		.message-right,
		.message-left-1,
		.message-left-2 {
			position: absolute;
		}
		.message-right {
			top: 0;
			left: 285px;
		}
		.message-left-1 {
			top: 29px;
			left: -49px;
		}

		.message-left-2 {
			top: 144px;
			left: -7px;
		}
	}
	.what-inner {
		display: grid;
		grid-template-columns: auto auto;
		gap: 2.68rem;
		margin: 3.13rem 0 4.31rem;
	}
	.blocks {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.25rem;
		.inner {
			box-shadow: 0px 0px 18.4px 0px #a7dfff45;
			border-radius: 20px;
			padding: 2.75rem 2.5rem;
			h4 {
				color: #0864e4;
				font-size: var(--font-size-22);
				font-weight: 700;
				line-height: 1.88rem;
				height: 60px;
				padding: 0.5rem 0 0.81rem;
			}
			p {
				color: #111111;
				font-size: var(--font-size-16);
			}
		}
	}
	.our-vision {
		background-color: #e8f1ff;
		.sections-container {
			gap: 4rem !important;
		}
		h4,
		p {
			color: #000 !important;
		}
		h2 {
			color: #0864e4 !important;
		}
	}
	.awards {
		text-align: center;
		padding-block: 3.81rem;
		h2 {
			color: var(--blue-color);
		}
		/* img {
			margin: 3.88rem auto 0;
			display: block;
			width: 100%;
		} */
	}
	.awardimg {
		padding: 2rem;
		img {
			width: 100%;
		}
	}
	@media only screen and (max-width: 767px) {
		/* .banner {
			height: auto;
			h2 {
				font-size: 1.6rem !important;
			}
			
		} */
		.about-inner {
			grid-template-columns: auto;
			gap: 20px;
			padding-inline: 20px;
			div {
				width: 100%;
				h2 {
					font-size: var(--font-size-30);
				}
				h3 {
					font-size: var(--font-size-20);
				}
				p {
					font-size: var(--font-size-14);
				}
			}

			img {
				margin-left: 0;
				width: 100%;
			}
		}

		.our-mission {
			border-radius: 2rem !important;
			.sections-container {
				grid-template-columns: 1fr !important;

				section {
					max-width: 100% !important;
				}
				img {
					justify-self: center !important;
				}
			}
		}

		p {
			font-size: var(--font-size-14) !important;
		}
		.men {
			width: 189px;
			margin-left: 25%;
			padding-top: 82px;
		}
		.flower {
			width: 46px !important;
			right: 27% !important;
		}
		.message-left-1 {
			top: 20% !important;
			left: 17% !important;
		}
		.message-left-2 {
			top: 137px !important;
			left: 23% !important;
		}
		.message-right {
			left: 235px !important;
			top: 51px !important;
		}
		.what-inner {
			grid-template-columns: auto;
			gap: 1rem;
			.blocks {
				grid-template-columns: auto;
				gap: 1rem;
				h4 {
					font-size: var(--font-size-20) !important;
					line-height: 1.5rem !important;
				}
				p {
					font-size: var(--font-size-14) !important;
				}
			}
		}
		.images-illustration {
			min-width: fit-content !important;
		}
		/* .awards {
			img {
				width: 100%;
			}
		} */
		.our-vision {
			img {
				width: 49%;
				padding-top: 26px;
			}
		}
		.blocks {
			.inner {
				padding: 1rem;
				h4 {
					height: auto;
				}
			}
		}
	}

	@media only screen and (min-width: 300px) and (max-width: 767px) {
		.images-illustration {
			text-align: center;
			.men {
				margin: 0;
				width: 35%;
				padding-top: 0;
			}
		}
		.what-inner {
			padding-inline: 1rem;
			.blocks {
				grid-template-columns: auto;
			}
		}
		.our-mission {
			padding: 2rem 0 !important;
			.sections-container {
				gap: 1rem !important;
				h4 {
					font-size: var(--font-size-20) !important;
				}

				p {
					font-size: 0.8rem !important;
				}
			}
			img {
				width: 30%;
				padding-top: 0;
			}
		}
	}

	@media only screen and (min-width: 768px) and (max-width: 1200px) {
		.about-inner {
			grid-template-columns: auto;
			gap: 20px;
			padding-inline: 20px;
			div {
				width: 100%;
			}

			img {
				margin-left: 0;
				width: 100%;
				max-height: 450px;
			}
		}

		.what-inner {
			grid-template-columns: auto;
			padding: 0 20px;
			.images-illustration {
				text-align: center;
				.men {
					width: 30%;
				}
				.message-right {
					left: 52%;
					top: -17px !important;
				}
				.message-left-1 {
					top: -9px;
					left: 25%;
				}
				.message-left-2 {
					top: 73px;
					left: 28.5%;
				}
			}
		}
		.blocks {
			.inner {
				h4 {
					height: auto;
				}
			}
		}
		.about-us {
			.our-mission {
				border-radius: 3rem;
				.sections-container {
					width: 95%;
					section {
						max-width: 100%;
					}
				}
			}
		}

		.awards {
			padding-inline: 1rem;
		}
	}

	@media only screen and (min-width: 1200px) and (max-width: 1500px) {
		.about-inner {
			gap: 10px;
			padding-inline: 20px;
			div {
				img {
					margin: 0;
				}
			}

			img {
				margin-left: 0;
				width: 100%;
			}
		}

		.what-inner {
			padding: 0 1rem;
			.images-illustration {
				text-align: center;
				.men {
					width: 55%;
				}
				.message-right {
					top: -18px;
				}
				.message-left-1 {
					top: -6px;
					left: 1%;
				}
				.message-left-2 {
					top: 105px;
					left: 4%;
				}
			}
			.blocks {
				gap: 2rem;
				padding-inline: 1rem;
				.inner {
					padding: 1rem;
				}
			}
		}
		.awards {
			padding-inline: 1rem;
		}
	}

	@media only screen and (max-width: 450px) and (min-width: 400px) {
		.message-right {
			left: 252px !important;
		}
	}
	@media only screen and (max-width: 500px) and (min-width: 451px) {
		.message-right {
			left: 57% !important;
			top: 52px !important;
		}
		.message-left-1 {
			top: 20% !important;
			left: 19% !important;
		}
		.message-left-2 {
			top: 136px !important;
			left: 23% !important;
		}
	}
	@media only screen and (max-width: 600px) and (min-width: 501px) {
		.message-right {
			left: 57% !important;
			top: -28px !important;
		}
		.message-left-1 {
			top: -6% !important;
			left: 19% !important;
		}
		.message-left-2 {
			top: 19% !important;
			left: 23% !important;
		}
	}
	@media only screen and (max-width: 767px) and (min-width: 600px) {
		.message-right {
			left: 55% !important;
			top: -28px !important;
		}
		.message-left-1 {
			top: -6% !important;
			left: 24% !important;
		}
		.message-left-2 {
			top: 19% !important;
			left: 28% !important;
		}
	}
	@media only screen and (min-width: 900px) and (max-width: 1200px) {
		.message-right {
			left: 54% !important;
			top: 0px !important;
		}
		.message-left-1 {
			top: 31px !important;
			left: 29% !important;
		}
		.message-left-2 {
			top: 115px !important;
			left: 32.5% !important;
		}
	}
</style>
