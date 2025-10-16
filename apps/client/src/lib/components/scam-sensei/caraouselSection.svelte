<script>
    import { onMount, onDestroy } from 'svelte';
    import { browser } from '$app/environment'; 
    
    let carousel;
    let slides;

    let currentIndex = 0;
    let visibleSlides ;
    let isTransitioning = false;
    let leftClicked = false;
    let rightClicked = false;

    // Step data from main page
    let stepData = [
      { 
        id: 1, 
        image: '/scam-sensei/step-1.svg',
        title: 'Choose Your Protection Focus',
        description: 'Tell us who you\'re protecting - yourself, elderly parents, or teenagers. We customize everything for their specific needs.'
      },
      { 
        id: 2, 
        image: '/scam-sensei/step-2.svg',
        title: 'Pick Your Training Channels',
        description: 'Select which ways your family prefers to communicate - text messages, emails, or phone calls. We\'ll practice through those channels'
      },
      { 
        id: 3, 
        image: '/scam-sensei/step-3.svg',
        title: 'Scam Drills Go Live',
        description: 'Receive simple, clearly-marked training scenarios that gradually build recognition skills. No pressure, no confusion.'
      },
      { 
        id: 4, 
        image: '/scam-sensei/step-4.svg',
        title: 'Watch Progress Build',
        description: 'See real improvement through easy-to-understand reports. Celebrate wins and identify areas for a little extra practice.'
      },
      { 
        id: 5, 
        image: '/scam-sensei/step-5.svg',
        title: '24/7 Instant Support',
        description: 'If you ever run into something suspicious in real life, just call our toll-free <span style="color: #0029C9; font-weight: 700;">Unscammy Live Companion</span> line for instant verification and guidance.'
      }
    ];
   

    function updateVisibleSlides() {
      if (!browser) return;
      const width = window.innerWidth;
      
      if (width >= 1024) {
        visibleSlides = 4;
      } else if (width >= 768) {
        visibleSlides = 3;
      } else if (width >= 480) {
        visibleSlides = 2;
      } else {
        visibleSlides = 1;
      }

      // Ensure currentIndex doesn't exceed valid range
      const maxIndex = Math.max(0, stepData.length - visibleSlides);
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }

      // Set slide widths based on container width
      const containerWidth = carousel.parentElement.offsetWidth;
      const slideWidth = (containerWidth - (visibleSlides - 1) * 10) / visibleSlides;
      
      slides.forEach((slide) => {
        slide.style.width = `${slideWidth}px`;
      });

      moveCarousel();
    }

    function moveCarousel() {
      const containerWidth = carousel.parentElement.offsetWidth;
      const slideWidth = (containerWidth - (visibleSlides - 1) * 10) / visibleSlides;
      const translateX = (slideWidth + 10) * currentIndex;
      carousel.style.transform = `translateX(-${translateX}px)`;
    }

    function nextSlide() {
      if (isTransitioning) return;
      
      const maxIndex = Math.max(0, stepData.length - visibleSlides);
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

    onMount(() => {
      if (!browser) return;
      
      carousel = document.getElementById("carousel");
      slides = document.querySelectorAll(".slide");

      // Enhanced touch support
      let startX = 0;
      let startY = 0;
      let isDragging = false;

      carousel.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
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
      });

      // Keyboard support
      document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          prevSlide();
        } else if (e.key === "ArrowRight") {
          nextSlide();
        }
      });

      // Handle window resize with debouncing
      let resizeTimeout;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateVisibleSlides, 100);
      });

      // Initialize on load
      updateVisibleSlides();
    });

    onDestroy(() => {
      if (!browser) return;
      // Cleanup event listeners if needed
    });
</script>
  
  <div class="carousel-container">
    <div class="carousel-wrapper">
      <div class="carousel" id="carousel">
        {#each stepData as step, i}
          <div class="slide">
            <div class="step">
              <div class="step-number">{step.id} </div>
             
               <div class="step-icon">
                <img src={step.image} alt="step-{step.id}" />
               </div>
          
              <div class="step-title">{step.title}</div>
              <div class="step-desc">{@html step.description}</div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <div class="arrows">
      <div class="arrow-btn" class:clicked={leftClicked} onclick={prevSlide} role="button" tabindex="0" onkeydown={(e) => null}>
        <!-- {#key leftClicked} -->
          <!-- {#if leftClicked} -->
          <img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
          <!-- {:else}
            <img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
          {/if} -->
        <!-- {/key} -->
      </div>

      <div class="arrow-btn right-arrow" class:clicked={rightClicked} onclick={nextSlide} role="button" tabindex="0" onkeydown={(e) => null}>
        <!-- {#key rightClicked} -->
          <!-- {#if rightClicked} -->
          <img src="/scam-sensei/left-arrow.svg" alt="Left arrow" />
          <!-- {:else}
            <img src="/scam-sensei/left-arrow.svg" alt="Right arrow" class="right-arrow" />
          {/if} -->
        <!-- {/key} -->
      </div>
    </div>
  </div>

  
  <style>
    
    .carousel-container {
      position: relative;
      overflow: hidden;
      width: 100%;
      max-width: 1200px;
      background: #fff;
      border-radius: 10px;
      padding: 0 1rem;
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

    .slide {
      flex-shrink: 0;
      width: 100%;
      margin-right: 10px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .slide:last-child {
      margin-right: 0;
    }

    /* Exact same styling as main page step cards */
    .step {
      background-image: url('/scam-sensei/step-card-bg.svg');
      background-size: cover;
      background-repeat: no-repeat;
      height: 100%;
      background-color: rgba(255, 255, 255, 1);
      border: 1px solid rgba(8, 94, 219, 1);
      border-radius: 3px 1px 1px 1px; /* top-left: 3px, rest 1px */
      box-shadow: 0px 2px 6px rgba(56, 127, 245, 0.3), 0px 13px 12px rgba(56, 127, 245, 0.05);
      padding: 50px 4px 10px 14px;
      position: relative;
      text-align: left;
      border-radius: 12px;
      border-bottom-width: 3px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      cursor: pointer;
    }

    .step:hover {
      transform: scale(1.05);
      box-shadow: 0px 8px 25px rgba(56, 127, 245, 0.4), 0px 20px 20px rgba(56, 127, 245, 0.1);
    }

    .step-number {
      position: absolute;
      top: 1%;
      left: 14%;
      transform: translateX(-50%);
      background: #085edb;
      color: white;
      font-weight: 700;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      line-height: 50px;
      text-align: center;
      font-size: 40px;
      z-index: 2;
    }

    .step-icon {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .step-title {
      font-weight: bold;
      font-size: 22px;
      margin: 10px 0 0 10px;
    }

    .step-desc {
      font-size: 14px;
      color: var(--light-gray, #666);
      font-weight: 500;
      line-height: 22px;
    }
   
    /* Arrow styling from Main component */
    .arrows {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 22px;
      margin-top: 20px;
      pointer-events: none;
      width: 100%;
    }

    .arrow-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 999px;
    }

    .arrows img {
      cursor: pointer;
      pointer-events: auto;
    }

    .arrow-btn.clicked img {
      background: linear-gradient(180deg, #E2F4FE 0%, #ADF5FE 100%);
      border-radius: 50%;
    }

    .right-arrow,
    .left-arrow {
      transform: rotate(180deg);
    }

    @media (max-width: 768px) {
      .step-title {
        font-size: 20px;
      }
    }

    @media (max-width: 475px) {
      .step-number {
        top: 5%;
      }
      .step-title{
        text-align: center;
      }
      .step-desc{
        text-align: center;
      }
    }
  </style>
