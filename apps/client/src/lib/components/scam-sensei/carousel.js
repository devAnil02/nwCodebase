// src/lib/carousel.js

export default function createCarousel(container) {
	let cardWidth = 0;
	let activeIndex = 0;
	let leftClicked = false;
	let rightClicked = false;
  
	let isScrollingManually = false;
	let scrollTimeout;
  
	// Recalculate cardWidth (used if you ever need it)
	function recalcCardWidth() {
	  const card = container.querySelector('.feedback-card');
	  if (card) {
		const style = getComputedStyle(card);
		cardWidth =
		  card.offsetWidth +
		  parseFloat(style.marginLeft) +
		  parseFloat(style.marginRight);
	  }
	}
  
	// Center the card at a given index
	function scrollToIndex(index) {
	  const cards = container.querySelectorAll('.feedback-card');
	  if (!cards.length) return;
  
	  index = Math.max(0, Math.min(index, cards.length - 1));
	  const containerCenter = container.offsetWidth / 2;
	  const card = cards[index];
	  if (!card) return;
  
	  const cardCenter = card.offsetLeft + card.offsetWidth / 2;
	  const targetScrollLeft = cardCenter - containerCenter;
	  const maxScroll = container.scrollWidth - container.offsetWidth;
	  const finalScroll = Math.max(0, Math.min(targetScrollLeft, maxScroll));
  
	  // disable auto-update for the duration of the scroll
	  isScrollingManually = true;
	  clearTimeout(scrollTimeout);
	  scrollTimeout = setTimeout(() => {
		isScrollingManually = false;
	  }, 300);
  
	  container.scrollTo({ left: finalScroll, behavior: 'smooth' });
	  activeIndex = index;
	}
  
	function scrollNext() {
	  scrollToIndex(activeIndex + 1);
	  rightClicked = true;
	  leftClicked = false;
	}
  
	function scrollPrev() {
	  scrollToIndex(activeIndex - 1);
	  leftClicked = true;
	  rightClicked = false;
	}
  
	function updateActiveIndex() {
	  if (isScrollingManually) return;
  
	  const center = container.scrollLeft + container.offsetWidth / 2;
	  const cards = container.querySelectorAll('.feedback-card');
	  let closest = 0;
	  let minDist = Infinity;
  
	  cards.forEach((card, i) => {
		const c = card.offsetLeft + card.offsetWidth / 2;
		const d = Math.abs(center - c);
		if (d < minDist) {
		  minDist = d;
		  closest = i;
		}
	  });
  
	  activeIndex = closest;
	}
  
	// ——— initialize ———
	recalcCardWidth();
	const onScroll = () => requestAnimationFrame(updateActiveIndex);
	const onResize = () => recalcCardWidth();
  
	container.addEventListener('scroll', onScroll);
	window.addEventListener('resize', onResize);
  
	// return your “API”:
	return {
	  scrollNext,
	  scrollPrev,
	  get activeIndex() {
		return activeIndex;
	  },
	  get leftClicked() {
		return leftClicked;
	  },
	  get rightClicked() {
		return rightClicked;
	  },
	  destroy() {
		container.removeEventListener('scroll', onScroll);
		window.removeEventListener('resize', onResize);
	  },
	};
  }
  