<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment'; 
  
  // Protection card data
  const protectionCards = [
    {
      id: 1,
      title: "Deepfake child voice scam",
      description: "Fake voices, emotional",
      icon: "/scam-sensei/deepfake.svg",
      alt: "deepfake"
    },
    {
      id: 2,
      title: "IRS/FBI calls",
      description: "Threats from fake authorities",
      icon: "/scam-sensei/fbi.svg",
      alt: "irs-fbi"
    },
    {
      id: 3,
      title: "PayPal/phishing links",
      description: "Click traps steal data",
      icon: "/scam-sensei/paypal.svg",
      alt: "paypal"
    },
    {
      id: 4,
      title: "Charity scams",
      description: "Fake causes, real theft",
      icon: "/scam-sensei/chrity.svg",
      alt: "charity"
    },
    {
      id: 5,
      title: "Job offers",
      description: "Scam jobs steal info",
      icon: "/scam-sensei/job.svg",
      alt: "job"
    },
    {
      id: 6,
      title: "Investment fraud",
      description: "Promises hide financial traps",
      icon: "/scam-sensei/fraud.svg",
      alt: "investment"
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

    // Ensure currentIndex doesn't exceed valid range
    const maxIndex = Math.max(0, protectionCards.length - currentVisibleSlides);
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }

    // Set slide widths based on container width
    if (carousel && carousel.parentElement) {
      const containerWidth = carousel.parentElement.offsetWidth;
      const gap = width <= 375 ? 10 : 20; // Smaller gap for very small screens
      const slideWidth = (containerWidth - (currentVisibleSlides - 1) * gap) / currentVisibleSlides;
      
      slides.forEach((slide) => {
        slide.style.width = `${slideWidth}px`;
        slide.style.minWidth = '0'; // Prevent flex issues
      });

      moveCarousel();
    }
  }

  function moveCarousel() {
    if (!carousel || !carousel.parentElement) return;
    
    const containerWidth = carousel.parentElement.offsetWidth;
    const width = window.innerWidth;
    const gap = width <= 375 ? 10 : 20; // Smaller gap for very small screens
    const slideWidth = (containerWidth - (currentVisibleSlides - 1) * gap) / currentVisibleSlides;
    const translateX = (slideWidth + gap) * currentIndex;
    
    carousel.style.transition = 'transform 0.5s ease-in-out';
    carousel.style.transform = `translateX(-${translateX}px)`;
    
    // Force reflow to ensure smooth animation
    carousel.offsetHeight;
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
  $: totalDots = Math.max(1, protectionCards.length - (currentVisibleSlides || 1) + 1);

  onMount(() => {
    if (!browser) return;
    
    // Initialize carousel with a slight delay to ensure DOM is ready
    setTimeout(() => {
      carousel = document.getElementById('protection-cards-carousel');
      slides = document.querySelectorAll('.protection-card-slide');

      if (!carousel) {
        console.error('Protection cards carousel element not found');
        return;
      }

      // Initialize the carousel
      updateVisibleSlides();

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

      // Cleanup function
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, 100);
  });
</script>

<div class="protection-cards-carousel-container">
  <div class="protection-cards-carousel-wrapper">
    <div class="protection-cards-carousel" id="protection-cards-carousel">
      {#each protectionCards as card, i}
        <div class="protection-card-slide">
          <div class="cover-card protection-card">
            <img src={card.icon} alt={card.alt}>
            
            <div class="card-content">
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </div>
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
  .protection-cards-carousel-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    max-width: 100%;
    margin: 1rem 0 0 0;
  }

  .protection-cards-carousel-wrapper {
    overflow: hidden;
    width: 100%;
    position: relative;
  }

  .protection-cards-carousel {
    display: flex;
    transition: transform 0.5s ease-in-out;
    width: fit-content;
    gap: 20px;
  }

  .protection-card-slide {
    flex-shrink: 0;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .cover-card {
    background: #ffffff;
    border-radius: 16px;
    padding: 24px;

    border: 1px solid #e5e7eb;
    transition: all 0.3s ease;
    width: 100%;
    max-width: 90%;
    height: 180px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
  }



  .protection-card {
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
    border: 1px solid #e2e8f0;
  }

  .cover-card img {
    width: 60px;
    height: 60px;
    object-fit: contain;
  }

  .card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 8px;
  }

  .card-content h4 {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0;
    line-height: 1.3;
  }

  .card-content p {
    font-size: 14px;
    color: #64748b;
    margin: 0;
    line-height: 1.4;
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

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .cover-card {
      height: 180px;
      padding: 20px;
    }
    
    .card-content h4 {
      font-size: 20px;
    }
    
    .card-content p {
      font-size: 18px;
    }
  }

  /* Specific optimizations for 375px screens */
  @media (max-width: 375px) {
    .protection-cards-carousel-container {
      margin: 0.5rem 0 0 0;
    }

    .protection-cards-carousel {
      gap: 10px; /* Smaller gap for very small screens */
    }

    .cover-card {
      height: 160px;
      padding: 16px;
      max-width: 95%; /* Slightly more width usage */
    }

    .card-content h4 {
      font-size: 14px;
      line-height: 1.2;
    }
    
    .card-content p {
      font-size: 12px;
      line-height: 1.3;
    }

    .cover-card img {
      width: 50px;
      height: 50px;
    }

    .dots {
      gap: 8px;
      margin-top: 15px;
    }

    .dot {
      width: 10px;
      height: 10px;
    }
  }


</style>

