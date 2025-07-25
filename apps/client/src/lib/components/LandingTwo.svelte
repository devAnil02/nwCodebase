<script>
	import { generateStars } from '../../utils';
	import Star from './icon/Star.svelte';
	import TextAnimate from './ui/TextAnimate.svelte';
	import Wrapper from './Wrapper.svelte';
	// You can replace these with your actual data

	const { hero } = $props();
	// console.log("hero",hero)
</script>

<div class="hero-slide" style={`background-image:url(${hero.slide.banner_image});`}>
	<Wrapper>
		{#each hero.slide.banner_labels as label, i}
			<div class="bar-badge badge-overlay"></div>
			<div class="bar-badge badge-{i} ">
				<img src={label.icon} alt="" class="badge-icon" />
				<p class="text">{label.top_label}</p>
			</div>
		{/each}
		<img
			class="badge-logo"
			style="position: absolute;"
			src={hero.slide.logo}
			alt={hero.slide.heading}
		/>

		<h1>
			{hero.slide.heading}
			<br />
			{hero.slide.sub_heading}
		</h1>
		<p>{hero.slide.description}</p>
	</Wrapper>
</div>

<style>
	.hero-slide {
		width: 100%;
		height: 100%;
		/* min-height: 658px;
		max-height: 75vh; */
		position: relative;
		background-position: center;
		background-size: cover;
		/* z-index: -2; */

		margin: 0;
		padding: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		text-align: center;

		color: white;
		h1 {
			font-size: 4rem;
			font-weight: 600;
			line-height: 1.2;
			margin-bottom: 1.5rem;
		}
		p {
			font-size: 1.4rem;
			line-height: 2rem;
			font-weight: 400;
			max-width: 600px;
		}
	}
	.bar-badge {
		position: absolute;
		display: flex;
		align-items: center;
		background: #d9ebf1;
		color: black;
		border-radius: 99px;
		padding: 0.25rem 1rem;
		font-weight: 500;

		/* Combined shadow for both effects */
		box-shadow:
			0 0 10px rgba(0, 0, 0, 0.81),
			/* Your existing shadow */ 0 0 0 5px #d9ebf1; /* This creates the "expanded background" effect */

		/* Optional: if you need to push it above other elements */
		z-index: 10;
		p {
			font-size: 1.125rem !important;
			text-align: start;
		}
	}

	.badge-overlay {
		position: absolute;
		z-index: -1; /* This puts the pseudo-element BEHIND the main badge */
		width: 100px;
		height: 100px;
		border-radius: 99px;
		background: transparent;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
	}

	.badge-icon {
		width: 24px;
		height: 24px;
		margin-right: 0.5rem;
	}
	.badge-logo {
		top: 5%;
		left: 13%;
		width: 250px;
	}
	.badge-0 {
		top: 30%;
		left: 5%;
	}
	.badge-1 {
		top: 20%;
		right: 10%;
	}
	.badge-2 {
		bottom: 20%;
		left: 15%;
	}
	.badge-3 {
		bottom: 20%;
		right: 15%;
	}
	.slide-bg {
		position: absolute;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: brightness(0.7);
	}

	/* Hero container */

	/* Responsive styles */
	@media (max-width: 1024px) {
		.hero-slide {
			min-height: 593px;
			background-position: center;
			background-color: #031b32;
			background-size: contain;
			background-repeat: no-repeat;
			h1 {
				font-size: 3rem;
			}
			p {
				font-size: 1rem;
			}
		}

		.bar-badge {
			.badge-icon {
				width: 1rem;
				height: 1rem;
			}
			p {
				font-size: 0.9rem !important;
			}
		}

		.badge-logo {
			top: 5%;
			left: 3%;
			width: 230px;
		}
		.badge-0 {
			top: 30%;
			left: 3%;
		}
		.badge-1 {
			top: 20%;
			right: 3%;
		}
		.badge-2 {
			bottom: 15%;
			left: 3%;
		}
		.badge-3 {
			bottom: 15%;
			right: 3%;
		}
	}

	@media (max-width: 768px) {
		.bar-badge {
			padding: 0.3rem 0.6rem;
			transform: scale(0.9);
		}

		.badge-logo {
			top: 5%;
			left: 2%;
			width: 220px;
		}
		.badge-0 {
			top: 22%;
			left: 2%;
		}
		.badge-1 {
			top: 15%;
			right: 2%;
		}
		.badge-2 {
			bottom: 15%;
			left: 2%;
		}
		.badge-3 {
			bottom: 25%;
			right: 2%;
		}
	}
	@media (max-width: 568px) {
		.hero-slide {
			min-height: 500px;

			h1 {
				font-size: 2rem;
				margin-top: 2rem;
				/* margin-bottom: 0.25rem; */
			}
			p {
				font-size: 1rem;
				line-height: 1.5;
			}
		}

		.bar-badge {
			padding: 0.2rem 0.5rem;
			transform: scale(0.8);
			margin-top: 1rem;

			.text {
				max-width: 170px;
				display: -webkit-box;
				line-clamp: 2;
				-webkit-line-clamp: 2;

				-webkit-box-orient: vertical;
				padding: 0.2rem 0.6rem;
			}
			p {
				font-size: 0.9rem !important;
			}
			.badge-icon {
				width: 1rem !important;
				height: 1rem !important;
				margin-right: 0.2rem;
			}
		}

		.badge-logo {
			top: 5%;
			left: 2%;
			right: auto;
			width: 180px;
		}
		.badge-0 {
			top: 23%;
			left: 2%;
			right: auto;
		}
		.badge-1 {
			top: 12%;
			right: 2%;
			left: auto;
		}
		.badge-2 {
			bottom: 20%;
			left: 2%;
			right: auto;
		}
		.badge-3 {
			bottom: 9%;
			right: 5%;
			left: auto;
		}
	}
</style>
