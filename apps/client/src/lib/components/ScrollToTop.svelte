<script>
    import { onMount } from 'svelte';
  
    let isVisible = $state(false);
  
    onMount(() => {
      const handleScroll = () => {
        isVisible = window.scrollY > 300; // Show after 300px scroll
      };
  
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    });
  
    function scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  </script>
  
  <button
    class="scroll-top"
    class:visible={isVisible}
    onclick={scrollToTop}
    aria-label="Scroll to top"
  >
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.6673 6L8.00065 10L3.33398 6" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    
  </button>
  
  <style>
    .scroll-top {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      
      background: var(--blue-color);
      color: white;
      border: none;
      border-radius: 50%;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      display: flex;
      padding:.5rem;

      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
      z-index: 100;

      svg{
       
        rotate: 180deg;
      }
    }
  
    .scroll-top.visible {
      opacity: 1;
      visibility: visible;
    }
  
    .scroll-top:hover {
      background: var(--primary-color);
      transform: translateY(-2px);
    }
  
    @media (max-width: 768px) {
      .scroll-top {
        bottom: 1.5rem;
        right: 1.5rem;
        padding: .35rem;
      }
    }
  </style>