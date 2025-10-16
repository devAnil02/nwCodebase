<script>
    import { modalStore } from '../../stores/storeModal';
    import TextAnimate from './ui/TextAnimate.svelte';
    import Star from './icon/Star.svelte';
	import { PUBLIC_PRODUCT_URL } from '$env/static/public';

    const { hero } = $props();
    const isOpen = $state(false);
    // const toggle = () => {
    //     modalStore.toggleModal();
    // };
</script>

<div class="hero-container">
    <div class="hero-content wrapper">
        <img
            class="badge-logo"
            style="position: absolute;"
            loading="eager"
            src={hero.slide.logo}
            alt={hero.slide.heading}
        />

        <div class="hero-text">
            <h1 class="hero-heading text-black">
                <div style="gap: .8rem;" class="flex align-center">
                    We <span class="text-blue">
                        <TextAnimate texts={hero.animation_words?.split(',') || ['Undo Scams', 'reports', 'help you']} />
                    </span>
                </div>
                to get your money back
            </h1>
            <p class="hero-subheading">{hero.sub_heading}</p>
            <button 	onclick={() => window.open(PUBLIC_PRODUCT_URL, '_blank')} style="letter-spacing: 1px;" class="btn btn-arrow btn-secondary btn-lg font-500">
                Report My Scam for Free
            </button>

            <!-- Ratings: show on all viewports -->
            <div class="trust-indicators" aria-label="Ratings and reviews">
                {#each hero.ratings as rating}
                    {#if rating.platform === 'Google' || rating.platform === 'BBB'}
                        <!-- Compact badge using site logo as in existing code -->
                        <img
                            class="badge-logo-1"
                            style="cursor: pointer;"
                            role="img"
                            tabindex="0"
                            alt={rating.platform}
                            onclick={() => window.open("https://www.bbb.org/us/ca/dublin/profile/cyber-security/unscammed-ai-1116-971596", '_blank')}
                            src={hero.slide.logo}
                        />
                    {:else}
                        <!-- Trustpilot-style badge -->
                        <div class="trust-badge trustpilot">
                            <div class="badge-icon">
                                <img src="/images/Star.png" alt="" />
                            </div>
                            <div class="badge-content">
                                <div class="badge-title">
                                    {rating.reviews_count ? `${rating.reviews_count} reviews` : rating.platform}
                                </div>
                                <div class="badge-rating">
                                    {rating.rating_count}
                                    <div class="stars" aria-hidden="true">
                                        {#each Array(5) as _, i}
                                            <Star
                                                fill={Math.max(0, Math.min(1, +rating.rating_count - i))}
                                                filledColor="#00b67a"
                                                emptyColor="#ddd"
                                                size="1.2em"
                                            />
                                        {/each}
                                    </div>
                                </div>
                            </div>
                        </div>
                    {/if}
                {/each}
            </div>

            
        </div>

        {#if hero.banner_labels?.length}
            <div class="hero-image-container">
                <img src="/images/hero.png" alt="Person using phone" class="hero-image" />

                <div class="message-bubble ai">
                    <img src={hero.banner_labels[0].icon} alt="Federal agency" />
                    <div class="bubble-text">
                        {hero.banner_labels[0].top_label}<br />{hero.banner_labels[0].bottom_label}
                    </div>
                </div>

                <div class="message-bubble powered">
                    <img src={hero.banner_labels[1].icon} alt="Federal agency" />
                    <div class="bubble-text">
                        {hero.banner_labels[1].top_label} <br />{hero.banner_labels[1].bottom_label}
                    </div>
                </div>

                <div class="message-bubble federal">
                    <div class="bubble-icon">
                        <img src={hero.banner_labels[2].icon} alt="Federal agency" />
                    </div>
                    <div class="bubble-text">
                        {hero.banner_labels[2].top_label} <br />{hero.banner_labels[2].bottom_label}
                    </div>
                </div>

                <div class="message-bubble police">
                    <div class="bubble-icon">
                        <img src={hero.banner_labels[3].icon} alt="Federal agency" />
                    </div>
                    <div class="bubble-text">
                        {hero.banner_labels[3].top_label}<br />{hero.banner_labels[3].bottom_label}
                    </div>
                </div>
            </div>
        {/if}
    </div>
</div>

<style>
	.badge-icon {
		width: 24px;
		height: 24px;
		margin-right: 0.5rem;
		/* border: 1px solid black; */
	}
	.text-blue{
		width:100%
	}

	/* Hero container */
	.hero-container {
		width: 100%;

		height: 100%;
		background: var(--light-blue);
		/* padding-top: 2rem; */
		padding: 2rem;
		display: flex;

		width: 100%;
		align-items: end;
	}

	/* Hero content */
	.hero-content {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0;
		margin: 0 auto;
		position: relative;
	}

	.hero-heading {
		font-size: 3.63rem;
		font-weight: 500;
		line-height: 1.1;
		margin-bottom: 1rem;
	}

	.hero-tagline {
		font-size: 3.63rem;
		font-weight: 500;
		line-height: 1.1;
		margin-bottom: 1rem;
		color: var(--dark-color);
	}

	.hero-subheading {
		font-size: 2.38rem;
		font-weight: 300;
		margin-bottom: 1.44rem;
		color: var(--dark-color);
	}
	.btn-arrow {
		padding-inline: 4rem;
	}
	.btn-arrow:hover {
		padding-right: 3.5rem;
	}

	.btn-arrow::after {
		content: '→';
		font-weight: bold;
		position: absolute;
		right: 1rem;
		opacity: 0;
		transform: translateX(-10px);
		transition: all 0.3s ease;
	}

	.btn-arrow:hover::after {
		opacity: 1;
		transform: translateX(0);
	}

	/* Trust indicators */
	.trust-indicators {
		/* display: none; */
		width: fit-content;
		display: flex;
		gap: 0.5rem;
		margin-top: 1rem;
		/* border: 1px solid red; */
		align-items: center;
		justify-items: center;
		/* border: 1px solid black; */
	}

	.trust-badge {
		display: flex;
		margin-top: 1rem;
		align-items: center;
		background-color: white;
		border-radius: 2rem;
		gap: 0.5rem;
		padding: 0.7rem 1rem;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
		border: 1px solid #707070;
	}

	.badge-icon {
		width: 24px;
		height: 24px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 0.5rem;
		font-weight: bold;
	}

	/* .google .badge-icon {
color: #4285f4;
} */

	.trustpilot .badge-icon {
		color: #00b67a;
	}

	.badge-title {
		font-size: 0.875rem;
		font-weight: 500;
		font-family: 'DM Sans', sans-serif;
		color: #646464;
	}

	.badge-rating {
		font-size: 1rem;
		font-weight: 600;
		color: #333;
		display: flex;
		gap: 0.2rem;
	}

	/* .google {
.badge-rating {
color: #f1a10c;
}
} */

	.trustpilot {
		.badge-rating {
			color: #00b67a;
		}
	}
	/* Hero image section */
	.hero-image-container {
		position: relative;
		flex: 1;
		display: flex;
		justify-content: center;
		min-height: 500px;
		margin-bottom: -2rem;
	}

	.hero-image-container::after {
		position: absolute;
		content: '';
		border-radius: 50%;
		background-color: #b1d3f333;
		height: 100%;
		aspect-ratio: 1;
		z-index: -1;
		top: 65%;
		left: 55%;
		transform: translate(-50%, -50%);
	}

	.hero-image {
		/* max-height: 65vh; */
		max-height: 520px;
		min-height: 450px;
		object-fit: contain;
		position: relative;
		z-index: 1;
	}

	/* Message bubbles */
	.message-bubble {
		position: absolute;
		background-color: white;
		border-radius: 1rem;
		padding: 0.88rem 2rem 0.88rem 1rem;
		line-height: 1.5rem;
		display: flex;
		gap: 0.5rem 1.06rem;
		align-items: center;
		/* box-shadow: 0px 0px 22px 0px #0864e445; */
		/* box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08); */
		z-index: 2;
		box-shadow: 0px 0px 22px 0px rgba(8, 100, 228, 0.27);
	}

	.bubble-icon {
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.2rem;
		border-radius: 50%;
		aspect-ratio: 1;
		img {
			width: 27px;
			height: 27px;
		}
	}
	.badge-logo {
		display: none;
		top: 0;
		width: 250px;
		background-color: var(--primary-color);
		border-radius: 1rem;
	}

	.bubble-text {
		font-size: var(--font-size-20);
		line-height: 1.3;
		font-weight: 550;
	}

	.federal {
		top: 63%;
		left: -5%;
		.bubble-icon {
			background-color: #e96f71;
		}
	}

	.ai {
		top: 15%;
		left: 5%;
		padding: 0.85rem 1.69rem;
		/* .bubble-icon {
background-color: transparent;
width:auto;
height: auto;
} */
	}
	.powered {
		top: 33%;
		right: 0%;
		padding-inline: 1.5rem;
	}

	.police {
		bottom: 20%;
		right: 0%;
		gap: 0.69rem;
		.bubble-icon {
			background-color: #6fe9b4;
		}
	}
	.badge-logo-1 {
		display: block;
		margin-top: 1rem;
		background-color: var(--primary-color);
		border-radius: 0.9rem;
			width: 35%;
		/* height: 50px; */
	}



	/* count container */
	/*
.count-container {
width: 100%;
padding-block: 0.8rem;
}
.count-card {
display: flex;
align-items: center;
gap: 0.5rem;
color: #fff;

span {
font-size: 1.4rem;
font-weight: 500;
}
}
.count-card h3 {
font-size: 4rem;
font-weight: 600;
} */

	.stars {
		display: inline-flex;
		gap: 2px;
		align-items: center;
	}

	/* Responsive styles */
	@media (max-width: 1024px) {
		.hero-content {
			flex-direction: column;
			text-align: center;
		}

		.hero-text {
			width: 100%;
			text-align: center;
			margin-bottom: 2rem;
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		.trust-indicators {
			justify-content: center;
			display: flex;
			flex-wrap: wrap;
			gap: 0.38rem;
		}
	}

	@media (max-width: 768px) {
		.hero-heading {
        font-size: 1.5rem !important;
        font-weight: 500 !important;
        line-height: 2rem !important;
    }
	.text-blue{
		width: 88% !important;
        font-size: 1.5rem !important;
        line-height: 4.25rem !important;
	}

		.badge-icon {
			margin-right: 0;
		}
		.hero-subheading {
			font-size: 1.13rem;
			margin-bottom: 0.8rem;
			margin-top: 0.2rem;
		}

		/* .count-container {
padding: 0.5rem 0;
div {
h3 {
font-size: 1.8rem;
}
span {
font-size: 0.95rem !important;
}
.count-card {
width: fit-content;
}
}
} */
	}


	@media (min-width: 769px) and (max-width: 1024px) {
		.text-blue {
			width: 60% !important;
			line-height: 1.25 !important;
		}
		/* Keep badge compact to avoid pushing layout */
		
	}

    /* @media (max-width: 991px) { */
    @media (max-width: 1024px) {
        .badge-logo {
			display: none;
		}
		.hero-container {
			min-height: fit-content;
		}
		.bubble-text {
			font-size: 0.89rem;
		}
		.badge-logo-1 {
			width: 28%;
		}
		.bubble-icon {
			width: 21px;
			height: 21px;
		}
		.bubble-icon img {
			width: 13px;
			height: 13px;
		}
		.trust-badge {
			gap: 0.4rem;
			padding: 0.4rem 0.5rem 0.4rem 0.5rem;
			/* padding:0.4rem; */
			text-align: start;
		}
		.hero-heading {
			font-size: 2.56rem;
			line-height: 1.25;
			font-weight: 500;
			width: 67%;
		}
		.hero-heading span {
			font-size: 2.56rem;
			font-weight: 500;
			line-height: 2.5;
			/* width: 56% !important; */
			min-width: fit-content;
			text-align: start;
			letter-spacing: -5%;
		}
		.trust-indicators {
			margin-top: 0.56rem;
			gap: 0.38rem;
			display: flex;
			flex-wrap: wrap;
		}
		.btn-lg {
			height: fit-content;
			font-size: 0.94rem;
			letter-spacing: 0 !important;
			font-weight: 600;
			padding: 0.5rem 1.7rem;
		}
		h1 div {
			justify-content: center;
			gap: 0.5rem !important;
		}
		.badge-title,
		.badge-rating {
			font-size: 0.59rem;
		}
		.badge-icon img {
			width: 16px;
			height: 16px;
		}
		.hero-image {
			max-height: 270px !important;
			min-height: 200px;
		}
		.hero-image-container {
			position: relative;
			flex: 1;
			display: flex;
			justify-content: center;
			min-height: fit-content;
			margin-bottom: 1rem;
		}
		.message-bubble {
			border-radius: 0.5rem;
			padding: 0.31rem 0.3rem 0.31rem 0.3rem;
			gap: 0.31rem;
			text-align: left;
		}
		/* .federal {
top: 43.5%;
right: 73%;
width: 59% !important;
.bubble-text {
width: 76%;
}
} */
		.police {
			bottom: 21%;
			right: -35%;
			gap: 0.69rem;
		}
		.ai {
			top: 15% !important;
			right: -31%;
		}
		/* .count-card span {
font-size: 0.75rem;
font-weight: 500;
}
.count-card h3 {
font-size: 2.19rem;
} */
		/* .wrapper { */
		/* gap: 1.38rem; */

		/* } */
		/* .count-card {
width: 191px;
max-width: 192px;
min-width: 136px;
} */
		.wrapper::-webkit-scrollbar {
			display: none;
		}
		.btn-arrow {
			padding-inline: 2.7rem;
		}
	}

	@media only screen and (max-width: 1024px) {
		.ai {
			top: 17%;
			left: -90%;
			right: auto;
		}
		.powered {
			right: -70%;
			top:25%;
		}
		.federal {
			top: 50%;
			left: -60%;
			text-align: left;
		}
		.police {
			bottom: 28%;
			right: -60%;
		}
	}

	@media only screen and (min-width: 1025px) and (max-width: 1300px) {
		.hero-heading {
			font-size: 2.63rem;
			margin-bottom: 1rem;
		}
		.hero-tagline {
			font-size: 2.63rem;
			margin-bottom: 1rem;
		}
		.hero-subheading {
			font-size: 1.5rem;
		}
		.hero-image {
			max-height: 506px;
		}
		.bubble-text {
			font-size: var(--font-size-14);
		}
	}
	@media only screen and (min-width: 1500px) and (max-width: 1600px) {
		.bubble-text {
			font-size: var(--font-size-16);
		}
	}
	@media only screen and (min-width: 1300px) and (max-width: 1499px) {
		.bubble-text {
			font-size: var(--font-size-14);
		}
	}

	@media (max-width: 568px) {
		.ai {
			left: 83% !important;
			width: 70%;
		}
		.badge-logo-1 {
		
			margin-top: 1.25rem !important;
			height: 2.5rem !important;
			border-radius: 0.65rem !important;
			width: 50%;
		}
		.hero-container {
			padding: 0;
			height: fit-content;
		}
		.hero-text {
			width: 100%;
			margin-bottom: 0rem;
		}
		.wrapper {
			gap: 1rem;
		}
		.message-bubble img {
			width: 19px;
		}
		.message-bubble.federal {
			/* right: auto !important; */
			width: 60% !important;
		}
		.federal {
			top: 60% !important;
			left: -35% !important;
			/* width: 100% !important; */
			.bubble-text {
				width: 70%;
			}
			.bubble-text {
				font-size: 10px;
				font-weight: 600;
			}
			/* width: fit-content; */
		}
		.btn-lg {
			font-size: 0.9rem !important;
			padding: 0.8rem 1.7rem !important;
		}
		.badge-title,
		.badge-rating {
			font-size: 8px !important;
			font-weight: 500;
			letter-spacing: 0.51px;
		}
		.badge-content {
			gap: 1px;
		}
		.badge-rating {
			gap: 0;
		}

		/* .bubble-text {
font-size: 2px;
} */
		.bubble-text {
			font-size: 10px !important;
			letter-spacing: -0.25px;
		}
		.badge-icon {
			width: 16px !important;
			height: 16px !important;
		}
		.stars {
			gap: 0;
		}
		.badge-icon {
			margin-right: 0;
			margin-bottom: 0.25rem;
		}
		.powered {
			top: 70%;
			/* right: 0%; */
			left: -35%;
			padding-inline: 1.5rem;
			width: fit-content;
		}
		.police {
			bottom: 21%;
			right: -40% !important;
			gap: 0.69rem;
		}
		.hero-image-container {
			margin-bottom: 0rem !important;
		}

		/* .count-container {
padding: 0.5rem 0;
div {
display: grid;
grid-template-columns: repeat(2, 1fr);
gap: 0.5rem;
h3 {
font-size: 1.5rem;
}
span {
font-size: 0.9rem !important;
}
.count-card {
display: flex;
flex-direction: column;
align-items: start;
width: 100%;
max-width: 100%;
min-width: 100%;
}
}
} */
	}


</style>
