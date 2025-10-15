<script>
    import { onMount, onDestroy } from 'svelte';
    import { browser } from '$app/environment'; 
    
    let carousel;
    let slides;

    let currentIndex = 0;
    let visibleSlides = 1;
    let isTransitioning = false;
    let leftClicked = false;
    let rightClicked = false;

    // Protection cards data
    let protectionData = [
      { 
        id: 1, 
        image: '/scam-sensei/p-card-1.svg',
        title: 'For Worried Adult Children',
        quote: 'Finally, I can sleep knowing my parents are prepared, not just warned.',
        benefits: [
          "Morning updates on your parent's progress",
          'Vigilant and self aware parents',
          "Family protection dashboard showing everyone's readiness levels"
        ]
      },
      { 
        id: 2, 
        image: '/scam-sensei/p-card-2.svg',
        title: 'For Independent Seniors',
        quote: 'I feel confident and sharp, not scared and helpless.',
        benefits: [
          'Gentle daily practice that builds confidence gradually',
          'Private learning - no embarrassment or judgment',
          "Mental exercise that's actually useful for staying safe"
        ]
      },
      { 
        id: 3, 
        image: '/scam-sensei/p-card-3.svg',
        title: 'For Parents of Teens',
        quote: 'My teenager now spots fake investment schemes before sharing their bank info.',
        benefits: [
          'Age-appropriate scenarios for teen-targeted scams',
          'Training delivered personalized for channels they actually use',
          'Builds critical thinking without feeling like a lecture'
        ]
      }
    ];
   

    function updateVisibleSlides() {
      
      const width = window.innerWidth;
      
      if (width >= 1024) {
        visibleSlides = 3;
      } else if (width >= 768) {
        visibleSlides = 2;
      } else {
        visibleSlides = 1;
      }

      // Ensure currentIndex doesn't exceed valid range
      const maxIndex = Math.max(0, protectionData.length - visibleSlides);
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }

      // Set slide widths based on container width
      const containerWidth = carousel.parentElement.offsetWidth;
      const slideWidth = (containerWidth - (visibleSlides - 1) * 30) / visibleSlides;
      
      slides.forEach((slide) => {
        slide.style.width = `${slideWidth}px`;
      });

      moveCarousel();
    }

    function moveCarousel() {
      const containerWidth = carousel.parentElement.offsetWidth;
      const slideWidth = (containerWidth - (visibleSlides - 1) * 30) / visibleSlides;
      const translateX = (slideWidth + 30) * currentIndex;
      carousel.style.transform = `translateX(-${translateX}px)`;
    }

    function nextSlide() {
      if (isTransitioning) return;
      
      const maxIndex = Math.max(0, protectionData.length - visibleSlides);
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
      const maxIndex = Math.max(0, protectionData.length - visibleSlides);
      if (index >= 0 && index <= maxIndex && index !== currentIndex) {
        isTransitioning = true;
        currentIndex = index;
        moveCarousel();
        setTimeout(() => isTransitioning = false, 500);
      }
    }

    // Calculate number of dots based on available slides
    $: totalDots = Math.max(1, protectionData.length - (visibleSlides || 1) + 1);

    onMount(() => {
      if (!browser) return;
      
      carousel = document.getElementById("protection-carousel");
      slides = document.querySelectorAll(".protection-slide");
      
      if (!carousel) {
        console.error("Carousel element not found");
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
      <div class="carousel" id="protection-carousel">
        {#each protectionData as card, i}
          <div class="protection-slide">
            <div class="protection-card">
              <div class="card-title">
                <img src={card.image} alt="protect-bg" class="protect-bg">
                <h3 class="card-title-text">{card.title}</h3>
              </div>
              <div class="divider"></div>	
              <p class="card-quote">"{card.quote}"</p>
              
              <div class="benefits-section">
                <h4 class="benefits-title">What you get:</h4>
                <ul class="benefits-list">
                  {#each card.benefits as benefit}
                    <li class="benefit-item">{benefit}</li>
                  {/each}
                </ul>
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
    
    .carousel-container {
      position: relative;
      overflow: hidden;
      width: 100%;
      max-width: 1200px;
      background: #fff;
      border-radius: 10px;
      padding:  1rem;
      margin: 40px auto 0 auto;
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

    .protection-slide {
      flex-shrink: 0;
      width: 100%;
      margin-right: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .protection-slide:last-child {
      margin-right: 0;
    }

    /* Protection card styling - matching original ProtectionCard exactly */
    .protection-card {
      background: white;
      padding: 30px;
      border-radius: 10px;
      transition: transform 0.3s ease-in-out, border 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
      text-align: left;
      max-width: 430px;
      width: 100%;
      height: 100%;
    }

    .protection-card:hover {
      transform: scale(1.03);
      border: 1px solid;
      border-image-source: linear-gradient(180deg, #E2F4FE 0%, #ADF5FE 100%);
      box-shadow: 
        0px 2px 6px 0px rgba(39, 102, 220, 0.3),
        0px 13px 12px 0px rgba(39, 102, 220, 0.05),
        0px 24px 15px 0px rgba(39, 102, 220, 0.05),
        0px 40px 16px 0px rgba(39, 102, 220, 0.05),
        0px 62px 17px 0px rgba(39, 102, 220, 0.05);
    }

    .card-title {
      display: flex;
      align-items: center;
      gap: 20px;
      font-size: 22px;
      font-weight: 700;
      color: #1e1d27;
      margin: 0 0 10px 0;
      line-height: 1.3;
      text-align: left;
    }

    .card-title-text {
      font-size: 22px;
      font-weight: 500;
      color: #1E1D27;
    }

    .protect-bg {
      width: 60px;
      height: 60px;
      object-fit: contain;
    }

    .card-quote {
      font-size: 16px;
      color: #6B7280;
      padding: 0;
      border: none;
      line-height: 1.5;
      text-align: left;
      font-weight: 500;
    }

    .benefits-section {
      margin-top: 10px;
      text-align: left;
    }

    .benefits-title {
      font-size: 20px;
      font-weight: 700;
      color: #1e1d27;
      margin-bottom: 12px;
      text-align: left;
    }

    .benefits-list {
      list-style: none;
      padding-left: 0;
      margin: 0;
      text-align: left;
    }

    .benefit-item {
      display: flex;
      font-size: 14px;
      font-weight: 400;
      color: #1E1D27;
      margin-bottom: 16px;
      line-height: 1.4;
      align-items: center;
      text-align: left;
      justify-content: flex-start;
    }

    .benefit-item::before {
      content: "";
      background-image: url("data:image/svg+xml,%3Csvg width='22' height='22' viewBox='0 0 22 22' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10.8801 21.6134C4.95204 21.6134 0.146729 16.8081 0.146729 10.8801C0.146729 4.95204 4.95204 0.146729 10.8801 0.146729C16.8081 0.146729 21.6134 4.95204 21.6134 10.8801C21.6134 16.8081 16.8081 21.6134 10.8801 21.6134ZM9.80995 15.1734L17.3984 7.58385L15.8807 6.06616L9.80995 12.138L6.77349 9.10155L5.2558 10.6192L9.80995 15.1734Z' fill='%2322CE83'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-size: contain;
      width: 22px;
      height: 22px;
      margin-right: 12px;
      flex-shrink: 0;
      margin-top: 0;
      display: inline-block;
    }

    .benefit-item:last-child {
      margin-bottom: 0;
    }

    .divider {
      width: 100%;
      height: 1px;
      background-color: #EAF1FA;
      margin: 24px 0;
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
  </style>
