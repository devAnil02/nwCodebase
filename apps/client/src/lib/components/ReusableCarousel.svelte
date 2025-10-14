<script>
    import { onMount, onDestroy } from 'svelte';
    import { browser } from '$app/environment'; 
    
    // Props for customization
    export let items = []; // Array of items to display
    export let visibleSlides = { mobile: 1, tablet: 2, desktop: 3 }; // Responsive slide counts
    export let gap = 30; // Gap between slides
    export let showArrows = true; // Show/hide navigation arrows
    export let showDots = false; // Show/hide dot indicators
    export let autoPlay = false; // Auto-play functionality
    export let autoPlayInterval = 3000; // Auto-play interval in ms
    export let carouselId = 'reusable-carousel'; // Unique ID for the carousel
    export let slideClass = 'carousel-slide'; // CSS class for individual slides
    export let containerClass = 'carousel-container'; // CSS class for container
    export let wrapperClass = 'carousel-wrapper'; // CSS class for wrapper
    export let carouselClass = 'carousel'; // CSS class for carousel
    
    let carousel;
    let slides;
    let currentIndex = 0;
    let currentVisibleSlides;
    let isTransitioning = false;
    let leftClicked = false;
    let rightClicked = false;
    let autoPlayTimer;

    function updateVisibleSlides() {
      if (!browser) return;
      
      const width = window.innerWidth;
      
      if (width >= 1024) {
        currentVisibleSlides = visibleSlides.desktop;
      } else if (width >= 768) {
        currentVisibleSlides = visibleSlides.tablet;
      } else {
        currentVisibleSlides = visibleSlides.mobile;
      }

      // Ensure currentIndex doesn't exceed valid range
      const maxIndex = Math.max(0, items.length - currentVisibleSlides);
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }

      // Set slide widths based on container width
      if (carousel && carousel.parentElement) {
        const containerWidth = carousel.parentElement.offsetWidth;
        const slideWidth = (containerWidth - (currentVisibleSlides - 1) * gap) / currentVisibleSlides;
        
        slides.forEach((slide) => {
          slide.style.width = `${slideWidth}px`;
        });

        moveCarousel();
      }
    }

    function moveCarousel() {
      if (!carousel || !carousel.parentElement) return;
      
      const containerWidth = carousel.parentElement.offsetWidth;
      const slideWidth = (containerWidth - (currentVisibleSlides - 1) * gap) / currentVisibleSlides;
      const translateX = (slideWidth + gap) * currentIndex;
      carousel.style.transform = `translateX(-${translateX}px)`;
    }

    function nextSlide() {
      if (isTransitioning) return;
      
      const maxIndex = Math.max(0, items.length - currentVisibleSlides);
      if (currentIndex < maxIndex) {
        isTransitioning = true;
        rightClicked = true;
        leftClicked = false;
        currentIndex++;
        moveCarousel();
        
        setTimeout(() => {
          isTransitioning = false;
        }, 500);
      }
    }

    function prevSlide() {
      if (isTransitioning) return;
      
      if (currentIndex > 0) {
        isTransitioning = true;
        leftClicked = true;
        rightClicked = false;
        currentIndex--;
        moveCarousel();
        
        setTimeout(() => {
          isTransitioning = false;
        }, 500);
      }
    }

    function goToSlide(index) {
      if (isTransitioning) return;
      
      const maxIndex = Math.max(0, items.length - currentVisibleSlides);
      if (index >= 0 && index <= maxIndex) {
        isTransitioning = true;
        currentIndex = index;
        moveCarousel();
        
        setTimeout(() => {
          isTransitioning = false;
        }, 500);
      }
    }

    function startAutoPlay() {
      if (autoPlay && items.length > currentVisibleSlides) {
        autoPlayTimer = setInterval(() => {
          const maxIndex = Math.max(0, items.length - currentVisibleSlides);
          if (currentIndex >= maxIndex) {
            currentIndex = 0;
          } else {
            currentIndex++;
          }
          moveCarousel();
        }, autoPlayInterval);
      }
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    onMount(() => {
      if (!browser) return;
      
      carousel = document.getElementById(carouselId);
      slides = document.querySelectorAll(`.${slideClass}`);

      if (!carousel) {
        console.error(`Carousel element with ID "${carouselId}" not found`);
        return;
      }

      // Enhanced touch support
      let startX = 0;
      let startY = 0;
      let isDragging = false;

      carousel.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
        stopAutoPlay();
      });

      carousel.addEventListener("touchmove", (e) => {
        if (!isDragging) return;
        
        const currentX = e.touches[0].clientX;
        const currentY = e.touches[0].clientY;
        const diffX = Math.abs(currentX - startX);
        const diffY = Math.abs(currentY - startY);
        
        // Prevent scrolling if horizontal swipe is detected
        if (diffX > diffY) {
          e.preventDefault();
        }
      });

      carousel.addEventListener("touchend", (e) => {
        if (!isDragging) return;
        
        const endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;
        
        if (Math.abs(diffX) > 50) {
          if (diffX > 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
        
        isDragging = false;
        startAutoPlay();
      });

      // Keyboard support
      const handleKeydown = (e) => {
        if (e.key === "ArrowLeft") {
          prevSlide();
        } else if (e.key === "ArrowRight") {
          nextSlide();
        }
      };
      
      document.addEventListener("keydown", handleKeydown);

      // Handle window resize with debouncing
      let resizeTimeout;
      const handleResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateVisibleSlides, 100);
      };
      
      window.addEventListener("resize", handleResize);

      // Initialize on load
      updateVisibleSlides();
      startAutoPlay();

      // Cleanup function
      return () => {
        document.removeEventListener("keydown", handleKeydown);
        window.removeEventListener("resize", handleResize);
        stopAutoPlay();
      };
    });

    onDestroy(() => {
      stopAutoPlay();
    });
</script>
  
  <div class={containerClass}>
    <div class={wrapperClass}>
      <div class={carouselClass} id={carouselId}>
        <slot {items} {currentIndex}>
          {#each items as item, i}
            <div class={slideClass}>
              <slot name="slide" {item} {i}>
                <!-- Default slot content - can be overridden -->
                <div class="default-slide-content">
                  {JSON.stringify(item)}
                </div>
              </slot>
            </div>
          {/each}
        </slot>
      </div>
    </div>

    {#if showArrows}
      <div class="arrows">
        <div onclick={prevSlide} role="button" tabindex="0" class="arrow-btn prev-arrow">
          {#key leftClicked}
            {#if leftClicked}
              <img src="/scam-sensei/right-arrow.svg" alt="Previous" class="left-arrow" />
            {:else}
              <img src="/scam-sensei/left-arrow.svg" alt="Previous" />
            {/if}
          {/key}
        </div>

        <div onclick={nextSlide} role="button" tabindex="0" class="arrow-btn next-arrow">
          {#key rightClicked}
            {#if rightClicked}
              <img src="/scam-sensei/right-arrow.svg" alt="Next" />
            {:else}
              <img src="/scam-sensei/left-arrow.svg" alt="Next" class="right-arrow" />
            {/if}
          {/key}
        </div>
      </div>
    {/if}

    {#if showDots}
      <div class="dots">
        {#each Array(Math.max(1, items.length - currentVisibleSlides + 1)) as _, i}
          <button 
            class="dot {currentIndex === i ? 'active' : ''}" 
            onclick={() => goToSlide(i)}
            aria-label="Go to slide {i + 1}"
          ></button>
        {/each}
      </div>
    {/if}
  </div>

  <style>
    .carousel-container {
      position: relative;
      overflow: hidden;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
    }

    .carousel-wrapper {
      overflow: hidden;
      width: 100%;
      position: relative;
    }

    .carousel {
      display: flex;
      transition: transform 0.5s ease-in-out;
      width: fit-content;
    }

    .carousel-slide {
      flex-shrink: 0;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .default-slide-content {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
      text-align: center;
    }

    .arrows {
      display: flex;
      justify-content: center;
      gap: 22px;
      margin-top: 20px;
      pointer-events: none;
    }

    .arrow-btn {
      cursor: pointer;
      pointer-events: auto;
      background: none;
      border: none;
      padding: 0;
    }

    .arrow-btn img {
      width: 24px;
      height: 24px;
    }

    .left-arrow {
      transform: rotate(180deg);
    }

    .right-arrow {
      transform: rotate(180deg);
    }

    .dots {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 20px;
    }

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: none;
      background: #ccc;
      cursor: pointer;
      transition: background 0.3s ease;
    }

    .dot.active {
      background: #085edb;
    }

    .dot:hover {
      background: #666;
    }
  </style>
