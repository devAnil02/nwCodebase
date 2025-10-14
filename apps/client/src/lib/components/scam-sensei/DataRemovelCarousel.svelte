<script>
    import { onMount, onDestroy } from 'svelte';
    import { browser } from '$app/environment'; 
    
    // Protection card data
    const protectionCards = [
      {
        id: 1,
        description: "No complicated software to learn",
        icon: "/scam-sensei/green-icon.svg",
        alt: "green-icon"
      },
      {
        id: 2,
        description: "No tech skills required",
        icon: "/scam-sensei/green-icon.svg",
        alt: "green-icon"
      },
      {
        id: 3,
        description: "Works on any phone or email",
        icon: "/scam-sensei/green-icon.svg",
        alt: "green-icon"
      },
      {
        id: 4,
        description: "Fits right into your daily routine",
        icon: "/scam-sensei/green-icon.svg",
        alt: "green-icon"
      }
    ];
    
  let carousel;
  let slides;
  let currentIndex = 0;
  let currentVisibleSlides = 1;
  let isTransitioning = false;
  let leftClicked = false;
  let rightClicked = false;
  
    function updateVisibleSlides() {
      if (!browser) return;
      
      const width = window.innerWidth;
      
      if (width >= 1024) {
        currentVisibleSlides = 3;
      } else if (width >= 768) {
        currentVisibleSlides = 2;
      } else {
        currentVisibleSlides = 1;
      }

      // Ensure currentVisibleSlides is always valid
      if (!currentVisibleSlides || currentVisibleSlides < 1) {
        currentVisibleSlides = 1;
      }
  
      // Ensure currentIndex doesn't exceed valid range
      const maxIndex = Math.max(0, protectionCards.length - currentVisibleSlides);
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }
  
      // Set slide widths based on container width
      if (carousel && carousel.parentElement) {
        const containerWidth = carousel.parentElement.offsetWidth;
        const gap = 20;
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
    const gap = 20;
    const slideWidth = (containerWidth - (currentVisibleSlides - 1) * gap) / currentVisibleSlides;
    const translateX = (slideWidth + gap) * currentIndex;
    carousel.style.transform = `translateX(-${translateX}px)`;
  }
  
    function nextSlide() {
      if (isTransitioning) return;
      
      const maxIndex = Math.max(0, protectionCards.length - currentVisibleSlides);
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
    const maxIndex = Math.max(0, protectionCards.length - currentVisibleSlides);
    if (index >= 0 && index <= maxIndex) {
      isTransitioning = true;
      currentIndex = index;
      moveCarousel();
      setTimeout(() => isTransitioning = false, 500);
    }
  }

  // Calculate number of dots based on available slides
  $: totalDots = Math.max(1, protectionCards.length - Math.max(1, currentVisibleSlides || 1) + 1);
  $: console.log('DataRemovelCarousel - currentVisibleSlides:', currentVisibleSlides, 'totalDots:', totalDots, 'currentIndex:', currentIndex);
  
    onMount(() => {
      if (!browser) return;
      
      carousel = document.getElementById('data-removal-carousel');
      slides = document.querySelectorAll('.data-removal-slide');
  
      if (!carousel) {
        console.error('Data removal carousel element not found');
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
  
      // Handle window resize with debouncing
      let resizeTimeout;
      const handleResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(updateVisibleSlides, 100);
      };
      
      window.addEventListener("resize", handleResize);
  
      // Initialize on load
      updateVisibleSlides();
  
      // Cleanup function
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    });
  </script>
  
  <div class="data-removal-carousel-container">
    <div class="data-removal-carousel-wrapper">
      <div class="data-removal-carousel" id="data-removal-carousel">
        {#each protectionCards as card, i}
          <div class="data-removal-slide">
            <div class="data-removal-card">
              <img src={card.icon} alt={card.alt}>
              <div class="data-removal-content">
                <p class="data-removal-text">{card.description}</p>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  
  <div class="data-removal-dots">
    {#each Array(totalDots) as _, index}
      <button 
        class="data-removal-dot {currentIndex === index ? 'active' : ''}" 
        on:click={() => goToSlide(index)}
        aria-label="Go to slide {index + 1}"
      ></button>
    {/each}
  </div>
  </div>
  
  <style>
    .data-removal-carousel-container {
      position: relative;
      overflow: hidden;
      width: 100%;
      max-width: 100%;
      margin: 1rem 0 0 0;
    }
  
    .data-removal-carousel-wrapper {
      overflow: hidden;
      width: 100%;
      position: relative;
    }
  
    .data-removal-carousel {
      display: flex;
      transition: transform 0.5s ease-in-out;
      width: fit-content;
      gap: 20px;
    }
  
    .data-removal-slide {
      flex-shrink: 0;
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  
    .data-removal-card {
      background: #ffffff;
      border-radius: 10px;
      padding: 1rem;
      box-shadow: 0px 4px 4px 0px #23286914;
      transition: all 0.3s ease;
      width: 100%;
  
      display: flex;
      align-items: center;
      gap: 1rem;
    }
  
    .data-removal-card:hover {
      transform: translateY(-2px);
      box-shadow: 0px 8px 15px rgba(0, 0, 0, 0.15);
    }
  
    .data-removal-card img {
      width: 40px;
      height: 40px;
      object-fit: contain;
    }
  
    .data-removal-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
  
  
    .data-removal-content p {
      font-size: 14px;
      font-weight: 500;
      color: var(--light-gray);
      margin: 0;
      line-height: 1.4;
    }

    .data-removal-text {
      color: #1e1d27 !important;
      font-weight: 500 !important;
      font-size: 18px !important;
    }
  
  .data-removal-dots {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 20px;
  }

  .data-removal-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: none;
    background-color: #d1d5db;
    cursor: pointer;
    transition: all 0.3s ease;
    outline: none;
  }

  .data-removal-dot:hover {
    background-color: #9ca3af;
    transform: scale(1.1);
  }

  .data-removal-dot.active {
    background-color: #3b82f6;
    transform: scale(1.2);
  }

  .data-removal-dot:focus {
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
  
    /* Responsive adjustments */
    @media (max-width: 768px) {
      .data-removal-card {
   
        padding: 20px;
      }
      
      
      .data-removal-content p {
        font-size: 18px;
      }
    }
  
  
  </style>
  
  