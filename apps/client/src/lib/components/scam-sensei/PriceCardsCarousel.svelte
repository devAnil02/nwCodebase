<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import PriceCard_mob from './price-card-mob.svelte';
  import PriceCard_2_mob from './price-card-2-mob.svelte';

  export let plans;
  export let loading;
  export let features;

  let carousel;
  let slides;
  let currentIndex = 0;
  let visibleSlides = 1;
  let isTransitioning = false;

  // Price card data
  const priceCards = [
    {
      id: 1,
      component: 'PriceCard_mob',
      props: {
        title: plans?.planA?.features?.name || 'Basic Plan',
        description: plans?.planA?.features?.description || '-----',
        price: plans?.planA?.price,
        originalPrice: plans?.planA?.originalPrice,
        hasDiscount: plans?.planA?.hasDiscount,
        currency_symbol: plans?.currency_symbol,
        uuid: plans?.planA?.plan_uuid,
        countryCode: plans?.countryCode,
        totalOff: plans?.planA?.totalOff?.toFixed(2),
        monthlyAmount: plans?.planA?.monthlyAmount?.toFixed(2),
        loading
      }
    },
    {
      id: 2,
      component: 'PriceCard_2_mob',
      props: {
        title: plans?.planB?.features?.name || '------',
        description: plans?.planB?.features?.description || 'Premium Plan',
        price: plans?.planB?.price,
        originalPrice: plans?.planB?.originalPrice,
        hasDiscount: plans?.planB?.hasDiscount,
        currency_symbol: plans?.currency_symbol,
        uuid: plans?.planB?.plan_uuid,
        countryCode: plans?.countryCode,
        totalOff: plans?.planB?.totalOff?.toFixed(2),
        monthlyAmount: plans?.planB?.monthlyAmount?.toFixed(2),
        loading
      }
    }
  ];

  // Update number of visible slides based on screen width
  function updateVisibleSlides() {
    if (!browser) return;

    const width = window.innerWidth;
    visibleSlides = width >= 768 ? 2 : 1;

    // Update slide widths
    slides = document.querySelectorAll('.price-card-slide');
    if (carousel && carousel.parentElement) {
      const containerWidth = carousel.parentElement.clientWidth;
      const slideWidth = (containerWidth - (visibleSlides - 1) * 20) / visibleSlides; // 20px gap

      slides.forEach(slide => {
        slide.style.width = `${slideWidth}px`;
      });

      // Ensure currentIndex is in bounds
      const maxIndex = Math.max(0, priceCards.length - visibleSlides);
      if (currentIndex > maxIndex) currentIndex = maxIndex;

      moveCarousel();
    }
  }

  function moveCarousel() {
    if (!carousel || !carousel.parentElement) return;
    const containerWidth = carousel.parentElement.clientWidth;
    const slideWidth = (containerWidth - (visibleSlides - 1) * 20) / visibleSlides;
    const translateX = (slideWidth + 20) * currentIndex;
    carousel.style.transform = `translateX(-${translateX}px)`;
  }

  function nextSlide() {
    if (isTransitioning) return;
    const maxIndex = Math.max(0, priceCards.length - visibleSlides);
    if (currentIndex < maxIndex) {
      isTransitioning = true;
      currentIndex++;
      moveCarousel();
      setTimeout(() => isTransitioning = false, 500);
    }
  }

  function prevSlide() {
    if (isTransitioning) return;
    if (currentIndex > 0) {
      isTransitioning = true;
      currentIndex--;
      moveCarousel();
      setTimeout(() => isTransitioning = false, 500);
    }
  }

  function goToSlide(index) {
    if (isTransitioning) return;
    const maxIndex = Math.max(0, priceCards.length - visibleSlides);
    if (index >= 0 && index <= maxIndex && index !== currentIndex) {
      isTransitioning = true;
      currentIndex = index;
      moveCarousel();
      setTimeout(() => isTransitioning = false, 500);
    }
  }

  // Calculate number of dots based on available slides
  $: totalDots = Math.max(1, priceCards.length - visibleSlides + 1);

  onMount(() => {
    if (!browser) return;

    carousel = document.getElementById('price-cards-carousel');
    slides = document.querySelectorAll('.price-card-slide');

    updateVisibleSlides();

    // Handle touch events
    let startX = 0;
    let isDragging = false;

    if (carousel) {
      carousel.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        isDragging = true;
      });

      carousel.addEventListener('touchmove', e => {
        if (!isDragging) return;
        const diffX = Math.abs(e.touches[0].clientX - startX);
        if (diffX > 5) e.preventDefault(); // Prevent vertical scroll
      });

      carousel.addEventListener('touchend', e => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;

        if (Math.abs(diffX) > 50) {
          diffX > 0 ? nextSlide() : prevSlide();
        }

        isDragging = false;
      });
    }

    // Keyboard support
    const keyHandler = e => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    document.addEventListener('keydown', keyHandler);

    // Window resize
    let resizeTimeout;
    const resizeHandler = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(updateVisibleSlides, 100);
    };
    window.addEventListener('resize', resizeHandler);

    return () => {
      document.removeEventListener('keydown', keyHandler);
      window.removeEventListener('resize', resizeHandler);
    };
  });
</script>

<div class="mobile-subscription">
  <div class="features-section">
    <h4>Features you get</h4>
    <ul>
      {#each features as feature}
        <li>
          <img src="/scam-sensei/list-icon.svg" alt="">
          <span>{feature}</span>
        </li>
      {/each}
    </ul>
  </div>

  <!-- Price Cards Carousel -->
  <div class="price-cards-carousel-container">
    <div class="carousel-wrapper">
      <div class="carousel" id="price-cards-carousel">
        {#each priceCards as card}
          <div class="price-card-slide">
            {#if card.component === 'PriceCard_mob'}
              <PriceCard_mob {...card.props} />
            {:else if card.component === 'PriceCard_2_mob'}
              <PriceCard_2_mob {...card.props} />
            {/if}
          </div>
        {/each}
      </div>
    </div>

    <div class="dots">
      {#each Array(totalDots) as _, index}
        <button 
          class="dot {currentIndex === index ? 'active' : ''}" 
          on:click={() => goToSlide(index)}
          aria-label="Go to slide {index + 1}"
        ></button>
      {/each}
    </div>
  </div>
</div>

<style>
  .mobile-subscription {
    width: 100%;
  }

  .features-section {
    margin-bottom: 2rem;
  }

  .features-section h4 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: #1f2937;
  }

  .features-section ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .features-section li {
    display: flex;
    align-items: center;
    margin-bottom: 0.75rem;
    font-size: 1rem;
    color: #4b5563;
  }

  .features-section li img {
    width: 20px;
    height: 20px;
    margin-right: 0.75rem;
    flex-shrink: 0;
  }

  .price-cards-carousel-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    max-width: 100%;
    margin: 0 auto;
  }

  .carousel-wrapper {
    overflow: hidden;
    width: 100%;
  }

  .carousel {
    display: flex;
    transition: transform 0.5s ease-in-out;
  }

  .price-card-slide {
    flex-shrink: 0;
    margin-right: 20px;
    display: flex;
    justify-content: center;
  }

  .price-card-slide:last-child {
    margin-right: 0;
  }

  .dots {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 20px;
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: none;
    background-color: #d1d5db;
    cursor: pointer;
    transition: all 0.3s ease;
    outline: none;
  }

  .dot:hover {
    background-color: #9ca3af;
    transform: scale(1.1);
  }

  .dot.active {
    background-color: #3b82f6;
    transform: scale(1.2);
  }

  .dot:focus {
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }

  @media (max-width: 767px) {
    .price-card-slide {
      margin-right: 10px;
    }
  }

  @media (max-width: 480px) {
    .price-cards-carousel-container {
      padding: 0 0.5rem;
    }
    
    .price-card-slide {
      margin-right: 5px;
    }
  }
</style>
