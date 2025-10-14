<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  let carousel;
  let slides;
  let currentIndex = 0;
  let visibleSlides = 1;
  let isTransitioning = false;

  // Your alert data
  const alertData = [
    { id: 1, title: 'Alert Card 1', image: '/scam-sensei/alert-1.svg', alt: 'alert-1' },
    { id: 2, title: 'Alert Card 2', image1: '/images/alert-2.png', image2: '/images/alert-3.png', alt1: 'alert-2', alt2: 'alert-3' }
  ];

  // Update number of visible slides based on screen width
  function updateVisibleSlides() {
    if (!browser) return;

    const width = window.innerWidth;
    visibleSlides = width >= 768 ? 2 : 1;

    // Update slide widths
    slides = document.querySelectorAll('.alert-slide');
    const containerWidth = carousel.parentElement.clientWidth;
    const slideWidth = (containerWidth - (visibleSlides - 1) * 20) / visibleSlides; // 20px gap

    slides.forEach(slide => {
      slide.style.width = `${slideWidth}px`;
    });

    // Ensure currentIndex is in bounds
    const maxIndex = Math.max(0, alertData.length - visibleSlides);
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    moveCarousel();
  }

  function moveCarousel() {
    if (!carousel) return;
    const containerWidth = carousel.parentElement.clientWidth;
    const slideWidth = (containerWidth - (visibleSlides - 1) * 20) / visibleSlides;
    const translateX = (slideWidth + 20) * currentIndex;
    carousel.style.transform = `translateX(-${translateX}px)`;
  }

  function nextSlide() {
    if (isTransitioning) return;
    const maxIndex = Math.max(0, alertData.length - visibleSlides);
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
    const maxIndex = Math.max(0, alertData.length - visibleSlides);
    if (index >= 0 && index <= maxIndex && index !== currentIndex) {
      isTransitioning = true;
      currentIndex = index;
      moveCarousel();
      setTimeout(() => isTransitioning = false, 500);
    }
  }

  // Calculate number of dots based on available slides
  $: totalDots = Math.max(1, alertData.length - visibleSlides + 1);

  onMount(() => {
    if (!browser) return;

    carousel = document.getElementById('alert-carousel');
    slides = document.querySelectorAll('.alert-slide');

    updateVisibleSlides();

    // Handle touch events
    let startX = 0;
    let isDragging = false;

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

<div class="alert-carousel-container">
  <div class="carousel-wrapper">
    <div class="carousel" id="alert-carousel">
      {#each alertData as item}
        <div class="alert-slide">
          <div class="alert-card">
            {#if item.id === 1}
              <img src={item.image} alt={item.alt} class="alert-image" />
            {:else}
              <div class="stacked-images">
                <img src={item.image1} alt={item.alt1} class="stacked-image" />
                <img src={item.image2} alt={item.alt2} class="stacked-image" />
              </div>
            {/if}
          </div>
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

<style>
  .alert-carousel-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 1rem;
    border-radius: 10px;
    background: #fff;
  }

  .carousel-wrapper {
    overflow: hidden;
    width: 100%;
  }

  .carousel {
    display: flex;
    transition: transform 0.5s ease-in-out;
  }

  .alert-slide {
    flex-shrink: 0;
    margin-right: 20px;
    display: flex;
    justify-content: center;
  }

  .alert-slide:last-child {
    margin-right: 0;
  }

  .alert-card {
    background: #fff;
    border-radius: 10px;
    padding: 20px;
    min-height: 200px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    display: flex;
    justify-content: center;
    align-items: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .alert-card:hover {
    transform: scale(1.02);
    box-shadow: 0 8px 15px rgba(0,0,0,0.15);
  }

  .alert-image {
    max-width: 400px;
    width: 60%;
    object-fit: contain;
  }

  .stacked-images {
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: center;
    width: 100%;
  }

  .stacked-image {
    max-width: 350px;
    width: 60%;
    object-fit: contain;
    border-radius: 8px;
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
    .alert-card { min-height: 220px; padding: 15px; }
    .alert-image { max-width: 100%; }
    .stacked-image { max-width: 100%; }
  }

  @media (max-width: 480px) {
    .alert-carousel-container { padding: 1rem 0.5rem; margin: 20px auto; }
    .alert-card { min-height: 180px; padding: 10px; }
    .stacked-images { gap: 15px; }
  }
</style>
