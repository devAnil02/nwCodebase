<script>
	import { onMount } from 'svelte';
	import Wrapper from './Wrapper.svelte';
	export let message1 = '1. Transaction reversed: $25000 have been returned to your account. ';
	export let message2 = 'Dear customer your problem has been resolved.';
	export let message3 = 'We record your report for the future ';

	let estimatedHeight1 = 100;

	$: estimatedHeight1 = Math.max(100, 5 + Math.ceil(message1.length / 20) * 24);

	$: svgMarkup = `
    <svg
      width="218"
      height="${estimatedHeight1}"
      viewBox="0 0 218 ${estimatedHeight1}"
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
      <foreignObject x="10" y="10" width="200" height="${estimatedHeight1 - 20}" >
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
</script>

<div class="plans-container">
	<Wrapper>
		<h1 class="title center">Oue Plans</h1>
		<h4 class="para center font-weight-normal">Our progress will help you to get out</h4>

		<div class="plans">
			<h3>Sponser By California</h3>
			<h4 class="font-weight-normal">Trusted by millions</h4>

			<img src="plans-men.svg" alt="Plans Men" />
			<img src="plans-flower.svg" alt="Plans Flower" />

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
	</Wrapper>
</div>

<style>
	.plans {
		h4 {
			margin-bottom: calc(var(--padding-20) * 2);
		}
		position: relative;
		.message-right {
			position: absolute;
			top: 150px;
			left: 300px;
		}
		.message-left-1 {
			position: absolute;
			top: 100px;
			left: -50px;
		}

		.message-left-2 {
			position: absolute;
			top: 230px;
			left: 0;
		}
	}
</style>
