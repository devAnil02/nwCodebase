<script>
	import { modalStore } from '../../stores/storeModal';
	import { fetchData } from '../../utils/fetch';
	import { onDestroy } from 'svelte';
	import { page } from '$app/stores';
	import { PUBLIC_PRODUCT_URL } from '$env/static/public';

	// Subscribe to the store
	let modalState = $state();
	const unsubscribe = modalStore.subscribe((state) => {
		console.log('ReportModal: Store updated', state);
		modalState = state;
	});
	let modalKey = 0;

	let formData = $derived(modalState?.formData);
	let isSubmitting = $derived(modalState?.isSubmitting);
	let submitSuccess = $derived(modalState?.submitSuccess);
	const toggleModal = () => {
		modalStore.toggleModal();
	};
	const phoneRegex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

	const validateForm = () => {
		let errors = {};
		let isValid = true;

		if (!modalState.formData.first_name.trim()) {
			errors.first_name = 'First name is required';
			isValid = false;
		}

		if (!modalState.formData.last_name.trim()) {
			errors.last_name = 'Last name is required';
			isValid = false;
		}

		if (!modalState.formData.email.trim()) {
			errors.email = 'Email is required';
			isValid = false;
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(modalState.formData.email)) {
			errors.email = 'Please enter a valid email';
			isValid = false;
		}

		if (modalState.formData.phone_no && !phoneRegex.test(modalState.formData.phone_no)) {
			errors.phone_no = 'Please enter a valid phone number';
			isValid = false;
		}

		if (!modalState.formData.details.trim()) {
			errors.details = 'Details are required';
			isValid = false;
		}

		modalStore.setErrors(errors);
		return isValid;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!validateForm()) {
			return;
		}

		modalStore.setSubmitting(true);

		try {
			const result = await fetchData('report-forms', {
				method: 'POST',
				body: JSON.stringify({ data: formData })
			});

			if (result.error) {
				throw new Error(result.error);
			}

			formData = {};

			modalStore.setSubmitSuccess(true);
			modalStore.resetFormData(); // Reset form after successful submission
		} catch (error) {
			console.error('Submission error:', error);
			modalStore.setErrors({ submit: 'Failed to submit report. Please try again.' });
		} finally {
			modalStore.setSubmitting(false);
		}
	};

	const handleFileUpload = (e) => {
		modalStore.updateFormData('evidence', e.target.files);
	};

	const handleInputChange = (field, value) => {
		modalStore.updateFormData(field, value);
	};

	const handleCheckboxChange = (field, e) => {
		modalStore.updateFormData(field, e.target.checked);
	};

	// Check if current URL contains '/scam-sensei'
	let isScamSenseiPage = $derived($page.url.pathname.includes('/scam-sensei'));

	// Handle button click based on current page
	const handleButtonClick = () => {
		if (isScamSenseiPage) {
			window.location.href = '#subscription';
		} else {
			window.open(PUBLIC_PRODUCT_URL, '_blank');
		}
		// Modal will never open - keeping it closed forever
	};

	// Don't forget to unsubscribe when component is destroyed
	onDestroy(unsubscribe);
</script>

<button on:click={handleButtonClick } class="report-btn"> 
	{isScamSenseiPage ? 'Protect My Family' : 'Report a Scam Now'} 
</button>

<!-- Modal Overlay -->
{#if modalState?.showModal}
	<div
		class="modal-overlay"
		role="button"
		tabindex="0"
		on:click={toggleModal}
		on:keydown={(e) => e.key === 'Enter' && toggleModal()}
	>
		<!-- on:keydown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleModal()} -->
		<div
			role="button"
			tabindex="0"
			on:click|stopPropagation={() => {}}
			class="modal-content"
			key={modalKey}
			on:keydown={(e) => e.key === 'Enter'}
		>
			<!-- on:keydown={(e) => e.key === 'Enter' || e.key === ' '} -->
			<!-- <button class="modal-close" on:click={toggleModal}>×</button> -->

			{#if modalState.submitSuccess}
				<div class="success-message">
					<h3>Thank You for Your Report!</h3>
					<p>
						Your scam report has been submitted successfully. We'll review it and add it to our
						database.
					</p>
					<div class="success-icon">✓</div>
					<button class="submit-btn" on:click={toggleModal}>Close</button>
				</div>
			{:else}
				<div class="header">
					<div class="header-container">
						<h2 class="heading">Report Scam/Fraud</h2>
						<button class="modal-close" on:click={toggleModal}>×</button>
					</div>

					<p class="description">Help us protect others by reporting scams you've encountered.</p>
				</div>

				<form on:submit={handleSubmit} class="form">
					{#if isSubmitting}
						<div class="loading-overlay">
							<div class="loading-spinner"></div>
							<p>Submitting your report...</p>
						</div>
					{/if}

					<div class="form-row">
						<div class="form-group">
							<input
								type="text"
								class="form-control {modalState.errors.first_name ? 'error' : ''}"
								placeholder="First Name *"
								bind:value={formData.first_name}
								disabled={isSubmitting}
							/>
							{#if modalState.errors.first_name}
								<span class="error-message">{modalState.errors.first_name}</span>
							{/if}
						</div>

						<div class="form-group">
							<input
								type="text"
								class="form-control {modalState.errors.last_name ? 'error' : ''}"
								placeholder="Last Name *"
								bind:value={formData.last_name}
								disabled={isSubmitting}
							/>
							{#if modalState.errors.last_name}
								<span class="error-message">{modalState.errors.last_name}</span>
							{/if}
						</div>
					</div>

					<div class="form-group">
						<input
							type="email"
							class="form-control {modalState.errors.email ? 'error' : ''}"
							placeholder="Email Address *"
							bind:value={formData.email}
							disabled={isSubmitting}
						/>
						{#if modalState.errors.email}
							<span class="error-message">{modalState.errors.email}</span>
						{/if}
					</div>

					<div class="form-group">
						<input
							type="tel"
							class="form-control {modalState.errors.phone_no ? 'error' : ''}"
							placeholder="Phone Number (optional)"
							bind:value={formData.phone_no}
							disabled={isSubmitting}
						/>
						{#if modalState.errors.phone_no}
							<span class="error-message">{modalState.errors.phone_no}</span>
						{/if}
					</div>

					<div class="form-group">
						<input
							type="number"
							class="form-control {modalState.errors.amount_lost ? 'error' : ''}"
							placeholder="Amount Lost"
							bind:value={formData.amount_lost}
							min="0"
							step="0.01"
							disabled={isSubmitting}
						/>
						{#if modalState.errors.amount_lost}
							<span class="error-message">{modalState.errors.amount_lost}</span>
						{/if}
					</div>

					<div class="form-group">
						<textarea
							class="form-control {modalState.errors.details ? 'error' : ''}"
							placeholder="Additional Information *"
							bind:value={formData.details}
							rows="3"
							disabled={isSubmitting}
						></textarea>
						{#if modalState.errors.details}
							<span class="error-message">{modalState.errors.details}</span>
						{/if}
					</div>

					{#if modalState.errors.submit}
						<div class="error-message submit-error">{modalState.errors.submit}</div>
					{/if}

					<!-- <button type="submit" disabled={isSubmitting} class="submit-btn">
						{#if isSubmitting}
							<svg class="spinner" viewBox="0 0 50 50">
								<circle class="path" cx="25" cy="25" r="20" fill="none" stroke-width="5"></circle>
							</svg>
							Submitting...
						{:else}
							Submit Report
						{/if}
					</button> -->
				</form>
				<div class="footer_submit">
					<button class="cancel_button" on:click={toggleModal}> Cancel </button>
					<button type="submit" on:click={handleSubmit} disabled={isSubmitting} class="submit-btn">
						{#if isSubmitting}
							<svg class="spinner" viewBox="0 0 50 50">
								<circle class="path" cx="25" cy="25" r="20" fill="none" stroke-width="5"></circle>
							</svg>
							Submitting...
						{:else}
							Submit Report
						{/if}
					</button>
				</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	/* Loading overlay */
	.loading-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: rgba(255, 255, 255, 0.8);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		z-index: 10;
	}

	.loading-spinner {
		width: 40px;
		height: 40px;
		border: 4px solid #f3f3f3;
		border-top: 4px solid #0864e4;
		border-radius: 50%;
		animation: spin 1s linear infinite;
		margin-bottom: 1rem;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	/* Button spinner */
	.spinner {
		animation: spin 1s linear infinite;
		width: 20px;
		height: 20px;
		margin-right: 8px;
	}

	.spinner circle {
		stroke: white;
	}

	/* Base button style */
	.report-btn {
		background-color: #0864e4;
		color: white;
		padding: 0.69rem 1.87rem;
		font-size: var(--font-size-16);
		font-weight: 600;
		border-radius: 6.25rem;
		border: none;
		cursor: pointer;
		transition: background-color 0.3s;
	}

	.report-btn:hover {
		background-color: #0754c0;
	}

	/* Modal styles */
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		width: 100%;
		background-color: rgba(0, 0, 0, 0.7);
		display: flex;
		align-items: center;
		justify-content: end;
		z-index: 9999;
		/* padding: 1rem; */
	}

	.modal-content {
		background: white;
		width: 500px;
		max-width: 500px;
		max-height: 100vh;
		height: 100%;
		overflow-y: auto;
		/* padding-left: 2rem;
		padding-right: 2rem;
		padding-bottom: 2rem; */
		/* margin-right: -1rem; */
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		position: relative;
	}

	.modal-close {
		position: absolute;
		right: 1rem;
		background: none;
		border: none;
		font-size: 2.5rem;
		cursor: pointer;
		color: var(--primary-color);
	}

	/* Success message */
	.success-message {
		text-align: center;
		padding: 2rem;
		color: green;
	}

	.success-message h3 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
	}

	.success-message p {
		font-size: 1rem;
		margin-bottom: 1.5rem;
	}

	.success-icon {
		font-size: 3rem;
		color: green;
		border: 3px solid green;
		border-radius: 50%;
		width: 5rem;
		height: 5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.5rem;
	}

	/* Form styling to match original */

	.header {
		position: sticky;
		top: 0;
		z-index: 10;
		background-color: #f1f7ff;
		margin-bottom: 2rem;
		/* padding-left: -rem; */
	}

	.header-container {
		display: flex;
		align-items: center;
	}

	.heading {
		font-size: 1.5rem;
		color: var(--primary-color);
		padding-top: 0.5rem;
		margin-bottom: 0.5rem;
		padding-left: 2rem;
		padding-right: 2rem;
	}

	.description {
		color: #8b8989;
		font-size: 1rem;
		padding-left: 2rem;
		padding-right: 2rem;
		padding-bottom: 0.5rem;
	}
	.form {
		display: flex;
		flex-direction: column;
		position: relative;
		/* position: absolute; */
		padding: 0 2rem;
		/* border: 1px solid black;  */
		width: 100%;
	}
	.form-row {
		gap: 1.13rem;
		width: 100%;
	}

	.form-group {
		margin-bottom: 1.31rem;
		width: 100%;
	}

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

	.form-control.error {
		border-color: red;
	}

	.error-message {
		color: red;
		font-size: 0.8rem;
		margin-top: 0.2rem;
		display: block;
	}

	textarea.form-control {
		border-radius: 2rem !important;
		min-height: 120px;
		resize: vertical;
	}

	.form-control::placeholder {
		color: #8b8989 !important;
		appearance: none;
	}
	/* Submit button */
	.submit-btn {
		background-color: #0864e4;
		color: white;
		padding: 0.69rem 1.87rem;
		font-size: var(--font-size-16);
		font-weight: 600;
		border-radius: 6.25rem;
		border: none;
		cursor: pointer;
		width: 100%;
		transition: background-color 0.3s;
		width: 12rem;
	}
	.cancel_button {
		/* background-color: #0864e4; */
		color: var(--primary-color);
		padding: 0.69rem 1.87rem;
		font-size: var(--font-size-16);
		font-weight: 600;
		border-radius: 6.25rem;
		border: 1px solid var(--primary-color);
		cursor: pointer;
		width: 100%;
		transition: background-color 0.3s;
		width: 10rem;
	}
	.footer_submit {
		/* bottom: 0; */
		/* position: absolute; */
		background-color: #f1f7ff;
		padding-top: 1.5rem;
		padding-bottom: 1.5rem;
		/* padding-right: 2rem; */
		width: 100%;
		display: flex;
		justify-content: center;
		gap: 1rem;
	}

	.submit-btn:hover:not(:disabled) {
		background-color: #0754c0;
	}

	.submit-btn:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.submit-error {
		text-align: center;
		margin-bottom: 1rem;
	}

	/* Responsive styles */
	@media only screen and (max-width: 767px) {
		/* .modal-content {
			padding: 1.5rem;
		} */

		textarea.form-control {
			border-radius: 1rem !important;
		}

		.form-control {
			padding: 0.44rem 0.81rem;
			font-size: 1rem;
		}

		.submit-btn {
			padding: 0.33rem 1.13rem;
			/* font-size: var(--font-size-10); */
			font-size: var(--font-size-16);
		}

		.cancel_button {
			width: 8rem;
		}

		.heading {
			font-size: 1.2rem;
		}

		.description {
			font-size: 0.8rem;
		}
		.report-btn {
			display: none;
		}
	}

	@media only screen and (min-width: 768px) and (max-width: 1024px) {
		.report-btn {
			display: none;
		}
		.form-control {
			padding: 0.64rem 1.13rem;
			font-size: var(--font-size-14);
		}
	}
</style>
