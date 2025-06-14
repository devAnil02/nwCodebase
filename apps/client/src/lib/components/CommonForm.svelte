<script>
	import { fetchData } from '../../utils/fetch';

	let formData = {
		first_name: '',
		last_name: '',
		email: '',
		phone: '',
		scam_type: '',
		message: ''
	};

	let errors = {};
	let isSubmitting = false;
	let submitSuccess = false;

	// Phone number validation regex
	const phoneRegex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

	const validateForm = () => {
		errors = {};
		let isValid = true;

		// First Name validation
		if (!formData.first_name.trim()) {
			errors.first_name = 'First name is required';
			isValid = false;
		}

		// Last Name validation
		if (!formData.last_name.trim()) {
			errors.last_name = 'Last name is required';
			isValid = false;
		}

		// Email validation
		if (!formData.email.trim()) {
			errors.email = 'Email is required';
			isValid = false;
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			errors.email = 'Please enter a valid email';
			isValid = false;
		}

		// Phone validation
		if (!formData.phone.trim()) {
			errors.phone = 'Phone number is required';
			isValid = false;
		} else if (!phoneRegex.test(formData.phone)) {
			errors.phone = 'Please enter a valid phone number';
			isValid = false;
		}

		// Scam Type validation
		if (!formData.scam_type.trim()) {
			errors.scam_type = 'Please enter a scam type';
			isValid = false;
		}

		// Message validation
		if (!formData.message.trim()) {
			errors.message = 'Message is required';
			isValid = false;
		}

		return isValid;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		isSubmitting = true;
		console.log(formData, 'formdata');

		try {
			// Here you would typically send the data to your backend
			// For demonstration, we'll simulate an API call
			const result = await fetchData('contact-forms', {
				method: 'POST',
				body: JSON.stringify({ data: formData })
			});

			console.log(result, 'result');

			if (result.error) {
				throw new Error(result.error);
			}

			console.log('Form submitted successfully!');
			errors = {};
			isSubmitting = false;

			// // Reset form on successful submission
			formData = {
				first_name: '',
				last_name: '',
				email: '',
				phone: '',
				scam_type: '',
				message: ''
			};

			submitSuccess = true;
		} catch (error) {
			console.error('Submission error:', error);
			errors.submit = 'Failed to submit form. Please try again.';
		} finally {
			isSubmitting = false;
		}
	};
</script>

<div class="contact-form-container">
	<h3>Contact Us</h3>

	{#if submitSuccess}
		<div class="success-message">Thank you for your message! We'll get back to you soon.</div>
	{/if}

	<form class="contact-form" on:submit={handleSubmit}>
		<div class="form-row">
			<div class="form-group half-width">
				<input
					type="text"
					class="form-control {errors.first_name ? 'error' : ''}"
					placeholder="First Name"
					bind:value={formData.first_name}
				/>
				{#if errors.first_name}
					<span class="error-message">{errors.first_name}</span>
				{/if}
			</div>
			<div class="form-group half-width">
				<input
					type="text"
					class="form-control {errors.last_name ? 'error' : ''}"
					placeholder="Last Name"
					bind:value={formData.last_name}
				/>
				{#if errors.last_name}
					<span class="error-message">{errors.last_name}</span>
				{/if}
			</div>
		</div>

		<div class="form-group">
			<input
				type="email"
				class="form-control {errors.email ? 'error' : ''}"
				placeholder="Email Address"
				bind:value={formData.email}
			/>
			{#if errors.email}
				<span class="error-message">{errors.email}</span>
			{/if}
		</div>

		<div class="form-group">
			<input
				type="tel"
				class="form-control {errors.phone ? 'error' : ''}"
				placeholder="+1 (000) 000-0000"
				bind:value={formData.phone}
			/>
			{#if errors.phone}
				<span class="error-message">{errors.phone}</span>
			{/if}
		</div>

		<div class="form-group">
			<input
				type="text"
				class="form-control {errors.scam_type ? 'error' : ''}"
				placeholder="Scam Type"
				bind:value={formData.scam_type}
			/>
			<!-- <select 
        class="form-control {errors.scam_type ? 'error' : ''}" 
        bind:value={formData.scam_type}
      >
        <option value="type1" selected disabled>Choose a Scam Type</option>
        <option value="type2">Phishing</option>
        <option value="type3">Tech Support Scams</option>
        <option value="type4">Online Shopping Scams</option>
      </select> -->
			{#if errors.scam_type}
				<span class="error-message">{errors.scam_type}</span>
			{/if}

			<!-- <i class="dropdown-icon">⌵</i> -->
		</div>

		<div class="form-group">
			<textarea
				placeholder="Your message here..."
				rows="4"
				class="form-control {errors.scam_type ? 'error' : ''}"
				bind:value={formData.message}
			></textarea>
			{#if errors.message}
				<span class="error-message">{errors.message}</span>
			{/if}
		</div>

		{#if errors.submit}
			<div class="error-message submit-error">{errors.submit}</div>
		{/if}

		<button class="submit-btn" type="submit" disabled={isSubmitting}>
			{#if isSubmitting}
				<span>Submitting...</span>
				<svg viewBox="0 0 24 24" height="20px" width="20px" class="spinner">
					<path
						d="M12,1A11,11,0,1,0,23,12,11,11,0,0,0,12,1Zm0,19a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"
						opacity=".25"
					/>
					<path
						d="M12,4a8,8,0,0,1,7.89,6.7A1.53,1.53,0,0,0,21.38,12h0a1.5,1.5,0,0,0,1.48-1.75,11,11,0,0,0-21.72,0A1.5,1.5,0,0,0,2.62,12h0a1.53,1.53,0,0,0,1.49-1.3A8,8,0,0,1,12,4Z"
					>
						<animateTransform
							attributeName="transform"
							type="rotate"
							dur="0.75s"
							values="0 12 12;360 12 12"
							repeatCount="indefinite"
						/>
					</path>
				</svg>
			{:else}
				<span>Submit Now</span>
				<svg viewBox="0 0 13 10" height="10px" width="15px">
					<path d="M1,5 L11,5"></path>
					<polyline points="8 1 12 5 8 9"></polyline>
				</svg>
			{/if}
		</button>
	</form>
</div>

<style>
	.contact-form-container {
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem;

		h3 {
			margin-bottom: 1rem;
			font-size: 1.5rem;
			color: var(--primary-color);
		}
	}

	.success-message {
		background-color: #d4edda;
		color: #155724;
		padding: 1rem;
		margin-bottom: 1.5rem;
		border-radius: 0.5rem;
		border: 1px solid #c3e6cb;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.form-row {
		display: flex;
		gap: 1.5rem;
		width: 100%;
	}

	.form-group {
		position: relative;
		width: 100%;
	}

	.half-width {
		width: calc(50% - 0.75rem);
	}

	.form-control {
		width: 100%;
		padding: 0.7rem 1.2rem;
		font-size: 0.9rem;
		color: var(--dark-color);
		background-color: white;
		border: 1px solid var(--light-gray);
		border-radius: 0.5rem;
		transition: all 0.3s ease;
		outline: none;
	}

	.form-control.error {
		border-color: #dc3545;
	}

	.form-control.error:focus {
		box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.2);
	}

	.form-control:focus {
		border-color: var(--primary-color);
		box-shadow: 0 0 0 3px rgba(8, 100, 228, 0.2);
	}

	.form-control::placeholder {
		color: #c1c1c1;
		opacity: 1;
	}

	textarea.form-control {
		border-radius: 0.5rem;
		min-height: 120px;
		resize: vertical;
	}

	/* Focus border animation */
	/* .focus-border {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background-color: var(--primary-color);
    transition: all 0.3s ease;
  }

  .form-control:focus ~ .focus-border {
    width: 100%;
    left: 0;
  } */

	/* Error message styling */
	.error-message {
		color: #dc3545;
		font-size: 0.8rem;
		margin-top: 0.25rem;
		display: block;
	}

	.submit-error {
		margin-top: -0.5rem;
		margin-bottom: -0.5rem;
		text-align: center;
	}

	/* Select dropdown styling */
	.select-wrapper {
		position: relative;
	}

	select.form-control {
		appearance: none;
		padding-right: 2.5rem;
		cursor: pointer;
	}

	.dropdown-icon {
		position: absolute;
		right: 1rem;
		top: 50%;
		transform: translateY(-50%);
		pointer-events: none;
		color: #c1c1c1;
		font-size: 1.2rem;
	}

	/* Submit button styling */
	.submit-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		background-color: var(--blue-color);
		color: white;
		padding: 1rem 2rem;
		font-size: 1rem;
		font-weight: 600;
		border: none;
		border-radius: 0.5rem;
		cursor: pointer;
		transition: all 0.3s ease;
		margin-top: 0.5rem;
		overflow: hidden;
		position: relative;
	}

	.submit-btn:hover:not(:disabled) {
		background-color: #0758c8;
		transform: translateY(-2px);
		box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
	}

	.submit-btn:active:not(:disabled) {
		transform: translateY(0);
	}

	.submit-btn:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.submit-btn svg {
		fill: none;
		stroke: white;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: all 0.3s ease;
		width: 1rem;
		height: 1rem;
	}

	.submit-btn:hover:not(:disabled) svg {
		transform: translateX(3px);
	}

	.spinner {
		animation: rotate 1.5s linear infinite;
	}

	@keyframes rotate {
		100% {
			transform: rotate(360deg);
		}
	}

	/* Responsive adjustments */
	@media (max-width: 768px) {
		.contact-form-container {
			padding: 1.5rem;
		}

		.form-row {
			flex-direction: column;
			gap: 1.5rem;
		}

		.half-width {
			width: 100%;
		}

		.form-control {
			padding: 0.875rem 1rem;
			font-size: 0.9375rem;
		}

		.submit-btn {
			padding: 0.875rem 1.5rem;
			font-size: 0.9375rem;
		}
	}

	@media (max-width: 480px) {
		.contact-form-container {
			padding: 1rem;
		}

		.form-control {
			padding: 0.5rem 0.8rem;
			font-size: 0.8rem;
		}

		.submit-btn {
			width: 100%;
			padding: 0.6rem 1.2rem;
		}
	}
</style>
