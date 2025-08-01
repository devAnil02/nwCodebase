<script>
  import { onMount } from 'svelte';
  import FeedbackCard from './+feedbackCard.svelte';

  let cards = [1, 2, 3, 4, 5]; // Dummy data – replace with actual feedback data

  let container;
  let cardWidth = 0;

  const scrollNext = () => {
    container.scrollBy({ left: cardWidth, behavior: 'smooth' });
  };

  const scrollPrev = () => {
    container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  };

  onMount(() => {
    // Update cardWidth based on first card
    const card = container.querySelector('.feedback-card');
    if (card) {
      cardWidth = card.offsetWidth + parseFloat(getComputedStyle(card).marginRight);
    }
  });
</script>

<div class="carousel-wrapper">
  <button class="arrow left" on:click={scrollPrev}>
    <img src="/scam-sensei/left-arrow.svg" alt="Previous" />
  </button>

  <div class="carousel" bind:this={container}>
    {#each cards as _, i}
      <div class="feedback-card">
        <section>
          <div class="testimonial-card">
              <div class="testimonial-header">
                 <img src="/scam-sensei/quote.svg" alt="">
               
                      <div class="google">
                                 
                        <img src="/scam-sensei/ratings.svg" alt="ratings"/>
                  
                 <img src="/scam-sensei/google.svg" alt="">
                   </div>
                      
              </div>
              <p class="testimonial-text">
                Lorem ipsum dolor sit amet consectetur. Neque ultrices cursus dignissim aliquet luctus libero dignissim. In morbi eget amet pellentesque gravida lobortis porta. Aliquet at risus eget non lobortis.
              </p>
              <div class="testimonial-footer">
                <img src="/scam-sensei/thomas.svg" alt="user" width="40" height="40">
                      
                <div class="user-info">
                  <span class="user-name">Mike Torello</span>
                  <span class="user-role">CEO of Initech</span>
                </div>
              </div>
            </div>
            
      </section>
      </div>
    {/each}
  </div>

  <button class="arrow right" on:click={scrollNext}>
    <img src="/scam-sensei/right-arrow.svg" alt="Next" />
  </button>
</div>

<style>
  .carousel-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    overflow: hidden;
  }

  .carousel {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding: 1rem 2rem;
    scroll-snap-type: x mandatory;
  }

  .feedback-card {
    scroll-snap-align: start;
    flex: 0 0 auto;
    width: 90%;
    max-width: 300px;
  }

  .arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    z-index: 1;
    cursor: pointer;
  }

  .arrow img {
    width: 32px;
    height: 32px;
  }

  .left {
    left: 0;
  }

  .right {
    right: 0;
  }

  .testimonial-card {
  background: white;
  border-radius: 16px;
  padding: 40px 24px 40px 40px;
  width: 360px;
  box-shadow: 0px 6px 50px 0px rgba(0, 0, 0, 0.08);

  display: flex;
  flex-direction: column;
  gap: 30px;
}

.testimonial-card:hover {
  transform: scale(1.06);
		transition: transform 0.3s ease-in-out;
}

.testimonial-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}



p{
   
font-weight: 400;

font-size: 16px;
color:#6B7782;


}
.google{
		display: flex;
		gap:16px;
	}



.testimonial-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
}



.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-weight: 500;
  font-size: 16px;
}

.user-role {
  font-size: 16px;
  font-weight:400;
  color: #6B7782;
}

  /* Responsive tweaks */
  @media screen and (min-width: 640px) {
    .feedback-card {
      width: 250px;
    }
  }

  @media screen and (min-width: 768px) {
    .feedback-card {
      width: 300px;
    }
  }

  @media screen and (min-width: 1024px) {
    .feedback-card {
      width: 350px;
    }
  }
</style>
