<script>
	import { fetchData } from '../../utils/fetch';

	let formData = {
		first_name: '',
		last_name: '',
		email: '',
		phone: '',
		scam_type: 'type1',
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
		if (!formData.phone || formData.phone.length < 9) {
			errors.phone = 'Phone number is required';
			isValid = false;
		} else if (!phoneRegex.test(formData.phone)) {
			errors.phone = 'Please enter a valid phone number';
			isValid = false;
		}

		// Scam Type validation
		if (formData.scam_type === 'type1') {
			errors.scam_type = 'Please select a scam type';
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

		try {
			const result = await fetchData('contact-forms', {
				method: 'POST',
				body: JSON.stringify({ data: formData })
			});

			if (result.error) {
				throw new Error(result.error);
			}

			errors = {};
			isSubmitting = false;

			formData = {
				first_name: '',
				last_name: '',
				email: '',
				phone: '',
				scam_type: 'type1',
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

	export let scamTypes = [
		{ label: 'Phishing' },
		{ label: 'Tech Support Scams' },
		{ label: 'Online Shopping Scams' }
	];
</script>

<div class="contact-form">
	{#if submitSuccess}
		<div class="success-message">Thank you for your message! We'll get back to you soon.</div>
	{/if}

	<form class="d-flex" on:submit={handleSubmit}>
		<div class="form-group">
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
		<div class="form-group">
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
				type="number"
				class="form-control {errors.phone ? 'error' : ''}"
				placeholder="+1 (000) 000-0000"
				bind:value={formData.phone}
			/>
			{#if errors.phone}
				<span class="error-message">{errors.phone}</span>
			{/if}
		</div>
		<div class="form-group">
			<select
				class="form-control {errors.scam_type ? 'error' : ''}"
				bind:value={formData.scam_type}
			>
				<option value="type1" selected disabled>Choose a Scam Type</option>
				{#each scamTypes as scam}
					<option value={scam.label}>{scam.label}</option>
				{/each}
			</select>
			{#if errors.scam_type}
				<span class="error-message">{errors.scam_type}</span>
			{/if}
		</div>
		<div class="form-group">
			<textarea
				placeholder="Message"
				rows="3"
				class="form-control {errors.message ? 'error' : ''}"
				bind:value={formData.message}
			></textarea>
			{#if errors.message}
				<span class="error-message">{errors.message}</span>
			{/if}
		</div>
		{#if errors.submit}
			<div class="error-message submit-error">{errors.submit}</div>
		{/if}
		<button type="submit" disabled={isSubmitting}>
			{#if isSubmitting}
				<span>Submitting...</span>
			{:else}
				<span>Submit Now</span>
			{/if}
		</button>
	</form>
</div>

<style>
	.form-control {
		border: 0.06rem solid #c1c1c1;
		border-radius: 6.25rem;
		padding: 0.94rem 1.13rem;
		font-size: var(--font-size-16);
		color: #8b8989;
		width: -moz-available;
		width: -webkit-fill-available;
		width: stretch;
		background-color: #fff;
		font-weight: 300;
		font-family: var(--font-name) !important;
	}
	.error {
		border-color: red;
	}
	.error-message {
		color: red;
		font-size: 0.8rem;
		margin-top: 0.2rem;
		display: block;
	}
	.success-message {
		color: green;
		margin-bottom: 1rem;
		font-weight: bold;
	}
	textarea{
		resize: vertical;
	}
	select,
	.form-control::placeholder {
		color: #8b8989 !important;
		appearance: none;
	}
	select {
		background-image: url('/selectarrow.svg');
		background-position: 95%;
		background-repeat: no-repeat;
	}

	option {
		color: #8b8989;
	}
	.form-group {
		width: 100%;
	}

	.form-group:first-child,
	.form-group:nth-child(2) {
		width: 48%;
	}
	form {
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1.31rem 1.13rem;
		margin-top: 2.94rem;
	}
	textarea {
		border-radius: 2rem !important;
	}
	button {
		background-color: #0864e4;
		color: var(--white-color);
		padding: 0.69rem 1.87rem;
		font-size: var(--font-size-16);
		font-weight: 600;
		border-radius: 6.25rem;
		border: none;
		margin-top: 0.75rem;
		cursor: pointer;
	}

	@media only screen and (max-width: 767px) {
		form {
			gap: 0.71rem 0.5rem;
			margin-top: 1.26rem;
		}
		.form-control {
			padding: 0.44rem 0.81rem;
			font-size: 0.63rem;
		}

		button {
			padding: 0.33rem 1.13rem;
			font-size: var(--font-size-10);
			margin-top: 0.91rem;
		}
	}
	@media only screen and (min-width: 900px) and (max-width: 1024px) {
		.form-control {
			padding: 0.54rem 1.13rem;
			font-size: var(--font-size-14);
		}
		.form-group:first-child,
		.form-group:nth-child(2) {
			width: 47%;
		}
	}
	@media only screen and (min-width: 1024px) and (max-width: 1400px) {
		.form-group:first-child,
		.form-group:nth-child(2) {
			width: 47%;
		}
		.form-control {
			padding: 0.64rem 1.13rem;
		}
	}
</style>
