// carousel.js
export function initFeedbackCarousel({ containerSelector, cardSelector, leftArrowSelector, rightArrowSelector, visibleCount = 1 }) {
	const container = document.querySelector(containerSelector);
	const cards = container.querySelectorAll(cardSelector);
	const leftArrow = container.querySelector(leftArrowSelector);
	const rightArrow = container.querySelector(rightArrowSelector);

	let currentIndex = 0;

	function updateCarousel() {
		cards.forEach((card, index) => {
			card.style.display = 'none';
			card.style.opacity = 0;
			card.style.transition = 'opacity 0.5s ease';
		});

		for (let i = 0; i < visibleCount; i++) {
			const showIndex = (currentIndex + i) % cards.length;
			const card = cards[showIndex];
			card.style.display = 'block';
			setTimeout(() => {
				card.style.opacity = 1;
			}, 20);
		}
	}

	function showNext() {
		currentIndex = (currentIndex + visibleCount) % cards.length;
		updateCarousel();
	}

	function showPrev() {
		currentIndex = (currentIndex - visibleCount + cards.length) % cards.length;
		updateCarousel();
	}

	leftArrow.addEventListener('click', showPrev);
	rightArrow.addEventListener('click', showNext);

	// Initial render
	updateCarousel();
}
