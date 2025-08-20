<script>
    import { onMount } from 'svelte';
    import { formatDate } from '../../utils';
    import Wrapper from './Wrapper.svelte';

    export let data;

    let isMobile = false;
    let currentIndex = 0;
    let interval;
    let slidesPerView = 3;
    let startX = 0;
    let endX = 0;
    
    function handleTouchStart(event) {
        startX = event.touches[0].clientX;
    }

    function handleTouchMove(event) {
        endX = event.touches[0].clientX;
    }

    function handleTouchEnd() {
        const deltaX = endX - startX;

        if (Math.abs(deltaX) > 50) {
            if (deltaX < 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }

    // Setup responsiveness
    const checkMobile = () => {
        isMobile = window.innerWidth < 768;
        slidesPerView = isMobile ? 1 : 3;
        // Reset index when changing view to prevent out of bounds
        currentIndex = Math.min(currentIndex, data.testimonials.length - slidesPerView);
    };

    const prevSlide = () => {
        currentIndex = Math.max(0, currentIndex - 1);
    };

    // Auto slide
    const nextSlide = () => {
        if (currentIndex < data.testimonials.length - slidesPerView) {
            currentIndex += 1;
        } else {
            currentIndex = 0;
        }
    };

    const startAutoPlay = () => {
        interval = setInterval(nextSlide, 3000);
    };

    const stopAutoPlay = () => clearInterval(interval);

    onMount(() => {
        checkMobile();
        window.addEventListener('resize', checkMobile);
        startAutoPlay();

        return () => {
            stopAutoPlay();
            window.removeEventListener('resize', checkMobile);
        };
    });
</script>

<section class="toc_container">
    <Wrapper>
        <section>
            <h1>{data.heading}</h1>
            <p>{data.sub_heading}</p>

            <div class="slider-wrapper">
                <!-- svelte-ignore a11y_no_static_element_interactions -->
                <div
                    class="slider-track"
                    style={`transform: translateX(-${currentIndex * (100/slidesPerView)}%);`}
                    on:mouseenter={stopAutoPlay}
                    on:mouseleave={startAutoPlay}
                    on:touchstart={handleTouchStart}
                    on:touchmove={handleTouchMove}
                    on:touchend={handleTouchEnd}
                >
                    {#each data.testimonials as t (t.id)}
                        <div class="slider-slide" style={`flex: 0 0 ${100/slidesPerView}%;`}>
                            <div class="card-wrapper">
                            <div class="card">
                                <div class="top">
                                    <img src="Google.svg" alt="Google" />
                                    <span class="stars">
                                        <img src="star.svg" alt="star" />
                                        <img src="star.svg" alt="star" />
                                        <img src="star.svg" alt="star" />
                                        <img src="star.svg" alt="star" />
                                        <img src="star.svg" alt="star" />
                                    </span>
                                    <span style="margin-left:auto;font-size:12px;color:gray">
                                        {formatDate(t.publishedAt)}
                                    </span>
                                </div>
                                <p class="line-clamp-4">{t.description}</p>
                                <h5>{t.writer}</h5>
                            </div>
                            </div>
                        </div>
                    {/each}
                </div>
            </div>

            <div class="pagination-dots">
                {#each Array(Math.ceil(data.testimonials.length / slidesPerView)) as _, i}
                    <span
                        tabindex="0"
                        role="button"
                        on:click={() => (currentIndex = i * slidesPerView)}
                        on:keydown={(e) => e.key === 'Enter' && (currentIndex = i * slidesPerView)}
                        aria-label="Go to slide {i + 1}"
                        class="dot {Math.floor(currentIndex / slidesPerView) === i ? 'active' : ''}"
                    ></span>
                {/each}
            </div>
        </section>
    </Wrapper>
</section>

<style>
    .toc_container {
        background-color: #f1f7ff;
        text-align: center;
    }
    .toc_container section:first-of-type {
        padding: clamp(2rem, 3.5vw, 3rem) 0;
    }
    .toc_container h1 {
        font-size: clamp(28px, 3.5vw, 36px);
        color: var(--blue-color);
        font-weight: 500;
    }
    .toc_container p {
        font-size: clamp(16px, 2vw, 18px);
    }

    .slider-wrapper {
        margin-top: 2rem !important;
        width: 100%;
        overflow: hidden;
        position: relative;
        margin: 0 auto;
    }

    .slider-track {
        display: flex;
        transition: transform 0.5s ease-in-out;
        width: 100%;
        /* padding: 0 1em; */
        will-change: transform;
    }

    .slider-slide {
        flex: 0 0 33.33%;
        /* padding: 0 10px; */
        box-sizing: border-box;
        min-width: 0; /* Prevent flex items from growing */
    }
.card-wrapper{
padding-inline: 10px;
height: 100%;

    .card {
        padding: 20px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        text-align: left;
        width: 100%;
        height: 100%;
    }
    .top {
        display: flex;
        gap: 10px;
        margin-bottom: 8px;
    }
    .top img {
        width: 17px;
        height: 17px;
    }
    .stars {
        color: #fbc02d;
    }
    .card p {
        font-size: var(--font-size-14) !important;
        color: #111;
    }
    .card h5 {
        font-size: var(--font-size-16);
        color: #111;
        margin-top: 1.2rem;
    }
}
    /* Dots */
    .pagination-dots {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin-top: 1rem;
    }
    .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: #ccc;
        cursor: pointer;
    }
    .dot.active {
        background-color: #1a73e8;
    }

    .line-clamp-4 {
        display: -webkit-box;
        -webkit-line-clamp: 5;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    @media (min-width: 768px) and (max-width: 1024px) {
        .slider-slide {
            flex: 0 0 50%;
        }
    }

    @media only screen and (max-width: 767px) {
        h1 {
            font-size: var(--font-size-26) !important;
        }
        p {
            font-size: var(--font-size-14);
        }
        .slider-slide {
            flex: 0 0 100%;
        }
        .card-wrapper{
            padding-inline: 0;
        }
        .toc_container section:first-of-type {
            padding: 0.5rem 0.5rem 0.5rem;
        }
        .slider-wrapper {
            padding: 0;
        }
        .slider-track {
            padding: 0;
        }
    }
</style>