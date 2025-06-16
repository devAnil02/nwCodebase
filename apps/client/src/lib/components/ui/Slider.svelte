<script>
    import { onMount } from 'svelte';
    
    // Props
    export let items = [];
    export let slidesPerView = 3;
    
    // Slots for custom content
    export let itemTemplate = undefined;
    
    let currentIndex = 0;
    let sliderContainer;
    let isDragging = false;
    let startPos = 0;
    let currentTranslate = 0;
    let prevTranslate = 0;
  
    // Responsive handling
    const updateSlidesPerView = () => {
      if (window.innerWidth < 768) {
        slidesPerView = 1;
      } else if (window.innerWidth < 1024) {
        slidesPerView = 2;
      } else {
        slidesPerView = 3;
      }
    };
  
    onMount(() => {
      updateSlidesPerView();
      window.addEventListener('resize', updateSlidesPerView);
      
      return () => {
        window.removeEventListener('resize', updateSlidesPerView);
      };
    });
  
    // Navigation functions
    const nextSlide = () => {
      if (currentIndex < items.length - slidesPerView) {
        currentIndex++;
      }
    };
  
    const prevSlide = () => {
      if (currentIndex > 0) {
        currentIndex--;
      }
    };
  
    const goToSlide = (index) => {
      if (index >= 0 && index <= items.length - slidesPerView) {
        currentIndex = index;
      }
    };
  
    // Touch/mouse events for dragging
    const touchStart = (event) => {
      isDragging = true;
      startPos = getPositionX(event);
      sliderContainer.style.cursor = 'grabbing';
    };
  
    const touchMove = (event) => {
      if (isDragging) {
        const currentPosition = getPositionX(event);
        currentTranslate = prevTranslate + currentPosition - startPos;
      }
    };
  
    const touchEnd = () => {
      isDragging = false;
      const movedBy = currentTranslate - prevTranslate;
      
      // Determine if the slide should change based on drag distance
      if (movedBy < -100 && currentIndex < items.length - slidesPerView) {
        currentIndex++;
      } else if (movedBy > 100 && currentIndex > 0) {
        currentIndex--;
      }
      
      prevTranslate = currentTranslate;
      sliderContainer.style.cursor = 'grab';
    };
  
    const getPositionX = (event) => {
      return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
    };
    
    // Calculate total number of pages for pagination dots
    $: totalPages = Math.ceil((items.length - slidesPerView + 1) / 1);
    $: trackWidth = items.length / slidesPerView * 100;
  </script>
  
  <div class="slider-container">
    <button aria-label="prev" class="nav-button prev" on:click={prevSlide} disabled={currentIndex === 0}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
      </svg>
    </button>
  
    <div 
      class="slider-track"
      bind:this={sliderContainer}
      on:mousedown={touchStart}
      on:mousemove={touchMove}
      on:mouseup={touchEnd}
      on:mouseleave={touchEnd}
      on:touchstart={touchStart}
      on:touchmove={touchMove}
      on:touchend={touchEnd}
      style="transform: translateX(-{currentIndex * 100 / slidesPerView}%); width: {trackWidth}%"
    >
      {#each items as item, i}
        <div class="slider-item" style="flex: 0 0 {100 / slidesPerView}%">
          {#if itemTemplate}
            <svelte:component this={itemTemplate} item={item} />
          {:else}
            <slot {item} index={i}>
              <!-- Default content if no slot is provided -->
              <div class="default-item">{JSON.stringify(item)}</div>
            </slot>
          {/if}
        </div>
      {/each}
    </div>
  
    <button aria-label="next" class="nav-button next" on:click={nextSlide} disabled={currentIndex >= items.length - slidesPerView}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
      </svg>
    </button>
  </div>
  
  <div class="pagination-dots">
    {#each Array(totalPages) as _, i}
      <button 
        class="dot {currentIndex === i ? 'active' : ''}" 
        on:click={() => goToSlide(i)}
        aria-label="Go to slide {i + 1}"
      ></button>
    {/each}
  </div>
  
  <style>
    .slider-container {
      position: relative;
      overflow: hidden;
      margin-bottom: 1.5rem;
    }
  
    .slider-track {
      display: flex;
      transition: transform 0.5s ease-in-out;
      cursor: grab;
    }
  
    .slider-item {
      padding: 0 1rem;
      box-sizing: border-box;
    }
  
    .default-item {
      padding: 1rem;
      background-color: #f5f5f5;
      border-radius: 8px;
      height: 100%;
    }
  
    .nav-button {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: white;
      border: none;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      cursor: pointer;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }
  
    .nav-button:hover {
      background-color: #f5f5f5;
    }
  
    .nav-button:disabled {
      opacity: 0.8;
      background-color: gray !important;
      cursor: not-allowed;
      svg
      {
        color:white;
        fill: white;
      }
    }
  
    .nav-button.prev {
      left: 10px;
    }
  
    .nav-button.next {
      right: 10px;
    }
  
    .nav-button svg {
      fill: #333;
    }
  
    .pagination-dots {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 1.5rem;
    }
  
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background-color: #ddd;
      border: none;
      padding: 0;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }
  
    .dot.active {
      background-color: #1a73e8;
    }
  </style>