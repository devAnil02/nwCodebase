// src/lib/components/scam-sensei/main.js
import { browser } from '$app/environment';

export function initTimelineSteps() {
	if (!browser) return; // Prevent SSR execution



	const stepsContainer = document.querySelector('.steps-container');
	const steps = document.querySelectorAll('.step');
	const timelineLine = document.querySelector('.timeline-line');

	if (!stepsContainer || steps.length === 0 || !timelineLine ) return;
	if (window.innerWidth < 1024) {
		steps.forEach((step) => {
			step.classList.remove('hidden');
			step.classList.add('no-transition'); // 👈 prevent animation
		});
		timelineLine.style.width = '100%';
		return;
	}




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

	let animationStarted = false; // ✅ NEW: ensure animation runs once

	function animateSteps() {
		if (animationStarted) return; // avoid re-trigger
		animationStarted = true; // ✅ mark it as started
	
		const showNextStep = () => {
			const visibleSteps = Array.from(steps).filter(
				(step) => !step.classList.contains('hidden')
			).length;
	
			if (visibleSteps < steps.length) {
				const step = steps[visibleSteps];
				step.classList.remove('hidden');
	
				const stepNumber = step.querySelector('.step-number');
				if (stepNumber) {
					stepNumber.classList.add('step-animated');
				}
	
				let progressPercentage = ((visibleSteps + 1) / steps.length) * 100;
				if (visibleSteps + 1 === steps.length) {
					progressPercentage = 82;
				}
				timelineLine.style.width = progressPercentage + '%';
	
				// ⏱️ Continue animating next step
				setTimeout(showNextStep, 800);
			}
		};
	
		showNextStep(); // ✅ Start chain
	}
	
	function onScroll() {
		if (!animationStarted && isInViewport(stepsContainer)) {
			animateSteps(); // ✅ Start only once
		}
	}
	

	window.addEventListener('scroll', onScroll);
	if (isInViewport(stepsContainer)) animateSteps();

	// Optional: return a cleanup function
	return () => {
		window.removeEventListener('scroll', onScroll);
	};
}
