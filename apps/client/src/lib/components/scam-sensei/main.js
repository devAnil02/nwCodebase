// src/lib/components/scam-sensei/main.js
import { browser } from '$app/environment';

export function initTimelineSteps() {
	if (!browser) return; // Prevent SSR execution

	const stepsContainer = document.querySelector('.steps-container');
	const steps = document.querySelectorAll('.step');
	const timelineLine = document.querySelector('.timeline-line');

	if (!stepsContainer || steps.length === 0 || !timelineLine) return;

	if (window.innerWidth < 1024) {
		steps.forEach((step) => {
			step.classList.remove('hidden');
			step.classList.add('no-transition'); // 👈 prevent animation
		});
		
		return;
	}

	steps.forEach((step, index) => {
		if (index > 0) step.classList.add('hidden');
	});

	timelineLine.style.transform = 'scaleX(0)'; // ✅ Start hidden


	function isInViewport(element) {
		const rect = element.getBoundingClientRect();
		return (
			rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.7 &&
			rect.bottom >= 0
		);
	}

	let animationStarted = false;

	function animateSteps() {
		if (animationStarted) return;
		animationStarted = true;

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
		
				// ✅ Get bounding boxes
				const firstStepRect = steps[0].getBoundingClientRect();
				const currentStepRect = step.getBoundingClientRect();
				const lineRect = document.querySelector('.timeline-line-2').getBoundingClientRect();
		
				// ✅ Calculate center positions
				const firstCenter = firstStepRect.left + firstStepRect.width / 2;
				const currentCenter = currentStepRect.left + currentStepRect.width / 2;
		
				// ✅ Distance between first step and current step center
				const pixelDistance = currentCenter - firstCenter;
		
				// ✅ Get total usable width of timeline line
				const totalLineWidth = lineRect.width;
		
				// ✅ Convert distance to scale ratio
				const progressRatio = Math.min(Math.max(pixelDistance / totalLineWidth, 0), 1);
		
				// ✅ Apply transform
				timelineLine.style.transform = `scaleX(${progressRatio})`;
		
				// ⏱️ Continue animating next step
				setTimeout(showNextStep, 800);
			}
		};
		

		showNextStep();
	}

	function onScroll() {
		if (!animationStarted && isInViewport(stepsContainer)) {
			animateSteps();
		}
	}

	window.addEventListener('scroll', onScroll);
	if (isInViewport(stepsContainer)) animateSteps();

	return () => {
		window.removeEventListener('scroll', onScroll);
	};
}

