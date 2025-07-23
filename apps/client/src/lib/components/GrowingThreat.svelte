<!-- <script>
	import Wrapper from './Wrapper.svelte';
	import { modalStore } from '../../stores/storeModal';
	import { onMount } from 'svelte';
	import { tweened } from 'svelte/motion';
	import { cubicOut} from 'svelte/easing';
	export let data;

	// Initialize tweened value
	const animatedValue = tweened(0,{ duration:3000, easing:cubicOut})
	let formattedValue = '0';
	// Format number with commas
	function formatNumber(num) {
		return num.toLocaleString();
	}

	onMount(() =>{
		// Extract number 
		const match = data.cards[0]?.desc?.match(/\d[\d,]*/);
		if (match) {
			const target = parseInt(match[0].replace(/,/g, ''));
			animatedValue.set(target);
		}
		// Subscribe to animation store to update the formatted number
		animatedValue.subscribe((value) => {
			formattedValue = formatNumber(Math.floor(value));
		});
	})
	// console.log("data",data.cards[0]?.desc)
</script> -->

<script>
    import Wrapper from './Wrapper.svelte';
    import { modalStore } from '../../stores/storeModal';
    import { tweened } from 'svelte/motion';
    import { cubicOut } from 'svelte/easing';
    export let data;

    // --- 1. Setup for the Counter ---
    // Initialize the tweened value at 0. It won't start animating yet.
    const animatedValue = tweened(0, { duration: 3000, easing: cubicOut });
    let formattedValue = '0';

    // Utility function to format the number with commas
    function formatNumber(num) {
        return num.toLocaleString();
    }

    // Subscribe to the tweened store to update the displayed value whenever it changes.
    animatedValue.subscribe((value) => {
        formattedValue = formatNumber(Math.floor(value));
    });

    // --- 2. Function to Start the Animation ---
    // This function will be called only when the component is visible.
    function startCounterAnimation() {
        const match = data.cards[0]?.desc?.match(/\d[\d,]*/);
        if (match) {
            const target = parseInt(match[0].replace(/,/g, ''));
            // This is where the animation is triggered by setting the new target value.
            animatedValue.set(target);
        }
    }

    // --- 3. The Lazy Load Action ---
    function lazyAnimate(node, startAnimationCallback) {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    startAnimationCallback();
                    observer.disconnect();
                }
            },
            { threshold: 0.1 } 
        );

        observer.observe(node);

        return {
            destroy() {
                observer.disconnect();
            }
        };
    }
</script>

<section class="growing" use:lazyAnimate={startCounterAnimation}>
	<Wrapper>
		<div class="position-relative">
			<img src={data.banner_image} alt={data.heading || data.sub_heading} />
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
						<span>{@html data.cards[1]?.desc}</span>
					</div>
					<div class="end">
						<div class="inner">
							<h6>{data.cards[2]?.heading}</h6>
							{@html data.cards[2]?.desc}
						</div>
					</div>
					<!-- <div class="inner">
						<h2>20 millions</h2>
						<p>People scammed last 3 years</p>
					</div> -->
				</div>
			</div>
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
		padding-bottom: 5.375rem;
	}
	.left {
		width: 40%;
	}
	.content {
		display: flex;
		flex-wrap: wrap;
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
	}
	h5 {
		font-size: var(--font-size-26);
		color: var(--dark-color);
		font-weight: 500;
		padding: 0.5rem;
	}
	.right {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: space-between;
		margin-top: 3.625rem;
		width: 32%;
		position: relative;
	}
	.inner {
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
	.inner :global(p) {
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
			background: linear-gradient(90deg, #0864e4 0%, #c230cf 100%);
			padding: 3px 34px;
			border-radius: 24px;
			color: #fff;
			font-size: 30px;
			margin: 0 auto;
			width: fit-content;
		}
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
			margin-bottom: .25rem;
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
			padding:0.7rem 1.5rem;
			margin: 0.75rem auto;
			margin-top: 1.5rem;
			display: flex;
		}
		.growing{
			padding-inline: 0rem !important;
			align-items: center ;
			display:  flex;
		}
		.content {
			/* display: grid; */
			/* width: 100%; */
			/* grid-template-columns: auto; */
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
				align-items: center;
				position: relative;
				margin-top: 1rem;
			}
		}
		img {
			width: 100%;
			height: 100%;
			object-fit: contain;
			position: absolute;
			bottom: -13%;
			left: 0;
			right: 0;
			margin: auto;
			display: none;
		}
		.inner h6 {
			font-size: var(--font-size-16);
			margin-bottom: 0.5rem;
		}
		/* .inner span, */
		/* p {
			font-size: 0.4rem !important;
			line-height: 1.6 !important;
			display: block;
			margin-top: 0.2rem;
		} */
		/* h2 {
			font-size: var(--font-size-12);
		} */
		/* .inner { */
			/* padding: 1rem ; */
			/* width: 71%; */
		/* } */
		/* .right .end + .inner {
			margin-top: 7.81rem;
			width: 6rem;
			position: relative;
			right: -18px;
			padding: 0.94rem 0.38rem 0.38rem;
		} */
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
