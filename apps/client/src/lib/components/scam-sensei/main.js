// src/lib/components/scam-sensei/main.js
import { browser } from '$app/environment';

export function initTimelineSteps() {
	if (!browser) return; // Prevent SSR execution



	const stepsContainer = document.querySelector('.steps-container');
	const steps = document.querySelectorAll('.step');
	const timelineLine = document.querySelector('.timeline-line');

	if (!stepsContainer || steps.length === 0 || !timelineLine ) return;

    	// ⛔ Skip animation on small screens


	steps.forEach((step, index) => {
		if (index > 0) step.classList.add('hidden');
	});

	timelineLine.style.width = '0%';

	function isInViewport(element) {
		const rect = element.getBoundingClientRect();
		return (
			rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.7 &&
			rect.bottom >= 0
		);
	}

	function animateSteps() {
		if (isInViewport(stepsContainer)) {
			const visibleSteps = Array.from(steps).filter(
				(step) => !step.classList.contains('hidden')
			).length;
			let progressPercentage = (visibleSteps / steps.length) * 100;

			// Cap it just before 100% so it doesn't overshoot
			if (visibleSteps === steps.length) {
				progressPercentage = 82; // Or whatever value visually looks right
			}

			timelineLine.style.width = progressPercentage + '%';
			// When starting the animation
		
			if (visibleSteps < steps.length) {
				setTimeout(() => {
					const step = steps[visibleSteps];
					step.classList.remove('hidden');
				
					// ✅ Trigger the animation by adding a class to step-number inside the step
					const stepNumber = step.querySelector('.step-number');
					if (stepNumber) {
						stepNumber.classList.add('step-animated'); // <-- animation trigger
					}
				
					// ✅ Update progress AFTER the step is shown
					let progressPercentage = ((visibleSteps + 1) / steps.length) * 100;
					if (visibleSteps + 1 === steps.length) {
						progressPercentage = 100; // cap for visual polish
					}
					timelineLine.style.width = progressPercentage + '%';
				
					// ✅ Continue showing the next step
					animateSteps();
				}, 800);
				
			}
		}
	}

	function onScroll() {
		if (isInViewport(stepsContainer) && timelineLine.style.width === '0%') {
			animateSteps();
		}
	}

	window.addEventListener('scroll', onScroll);
	if (isInViewport(stepsContainer)) animateSteps();

	// Optional: return a cleanup function
	return () => {
		window.removeEventListener('scroll', onScroll);
	};
}
