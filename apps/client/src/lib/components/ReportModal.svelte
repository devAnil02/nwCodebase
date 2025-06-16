<script>
	import { modalStore } from '../../stores/storeModal';
	import { fetchData } from '../../utils/fetch';
	import { onDestroy } from 'svelte';

	// Subscribe to the store
	let modalState;
	const unsubscribe = modalStore.subscribe((state) => {
		modalState = state;
	});
	let modalKey = 0;

	let formData = modalState.formData;
	let isSubmitting = modalState.isSubmitting;
	let submitSuccess = modalState.submitSuccess;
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

		if (!modalState.formData.scam_type) {
			errors.scam_type = 'Please select a scam type';
			isValid = false;
		}

		if (!modalState.formData.details.trim()) {
			errors.details = 'Details are required';
			isValid = false;
		}

		if (!modalState.formData.agreeTerms) {
			errors.agreeTerms = 'You must agree to submit a truthful report';
			isValid = false;
		}

		modalStore.setErrors(errors);
		return isValid;
	};

	
	const handleSubmit = async (e) => {
		e.preventDefault();
		console.log(formData, 'formdata', modalState.formData);
		if (!validateForm()) {
			return;
		}

		delete formData.agreeTerms;

		modalStore.setSubmitting(true);

		try {
			console.log('called');
			const result = await fetchData('report-forms', {
				method: 'POST',
				body: JSON.stringify({ data: formData })
			});
			console.log(result, 'result');

			if (result.error) {
				throw new Error(result.error);
			}

			modalStore.setSubmitSuccess(true);

			// Close the modal after 2 seconds (you can adjust the timing)
			setTimeout(() => {
				modalStore.toggleModal();
			}, 2000);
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

	// Don't forget to unsubscribe when component is destroyed
	onDestroy(unsubscribe);

	export let data;
</script>

<button on:click={() => modalStore.toggleModal()} class="report-btn"> Report a Scam Now </button>

<!-- Modal Overlay -->
{#if modalState.showModal}
	<div
		class="modal-overlay"
		role="button"
		tabindex="0"
		on:click={toggleModal}
		on:keydown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleModal()}
	>
		<div
			role="button"
			tabindex="0"
			on:click|stopPropagation={() => {}}
			class="modal-content"
			key={modalKey}
			on:keydown={(e) => e.key === 'Enter' || e.key === ' '}
		>
			<button class="modal-close" on:click={toggleModal}>×</button>

			{#if modalState.submit}
				<div class="success-message">
					<h3>Thank You for Your Report!</h3>
					<p>
						Your scam report has been submitted successfully. We'll review it and add it to our
						database.
					</p>
					<div class="success-icon">✓</div>
				</div>
			{:else}
				<div class="header">
					<h2 class="heading">Report Scam/Fraud</h2>
					<p class="description">Help us protect others by reporting scams you've encountered.</p>
				</div>

				<form on:submit={handleSubmit} class="form">
					<div class="form-row">
						<div class="form-group">
							<input
								type="text"
								class="form-control {modalState.errors.first_name ? 'error' : ''}"
								placeholder="First Name *"
								bind:value={formData.first_name}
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
						/>
						{#if modalState.errors.phone_no}
							<span class="error-message">{modalState.errors.phone_no}</span>
						{/if}
					</div>

					<div class="form-group">
						<select
							class="form-control {modalState.errors.scam_type ? 'error' : ''}"
							bind:value={formData.scam_type}
						>
							<option value="" selected disabled>Select Scam Type *</option>
							{#each data.scam_types as scam}
								<option value={scam.label}>{scam.label}</option>
							{/each}
						</select>
						{#if modalState.errors.scam_type}
							<span class="error-message">{modalState.errors.scam_type}</span>
						{/if}
					</div>

					<div class="form-group">
						<input
							type="text"
							class="form-control"
							placeholder="Scammer/Business Name"
							bind:value={formData.scammer_name}
						/>
					</div>

					<div class="form-group">
						<input
							type="url"
							class="form-control {modalState.errors.website ? 'error' : ''}"
							placeholder="Website URL (if applicable)"
							bind:value={formData.website}
						/>
						{#if modalState.errors.website}
							<span class="error-message">{modalState.errors.website}</span>
						{/if}
					</div>

					<div class="form-group">
						<input
							type="text"
							class="form-control"
							placeholder="How they contacted you"
							bind:value={formData.contact_method}
						/>
					</div>

					<!-- <div class="form-group">
						<select class="form-control" bind:value={formData.currencyType}>
							<option value="" selected disabled>Currency Type (if money was lost)</option>
							{#each data.currency_types as currency}
								<option value={currency.label}>{currency.label}</option>
							{/each}
						</select>
					</div> -->

					<div class="form-row">
						<div class="form-group">
							<input
								type="number"
								class="form-control {modalState.errors.amount_lost ? 'error' : ''}"
								placeholder="Amount Lost"
								bind:value={formData.amount_lost}
								min="0"
								step="0.01"
								disabled={!formData.currencyType}
							/>
							{#if modalState.errors.amount_lost}
								<span class="error-message">{modalState.errors.amount_lost}</span>
							{/if}
						</div>

						<div class="form-group">
							<input
								type="text"
								class="form-control {modalState.errors.wallet_address ? 'error' : ''}"
								placeholder="Recipient Wallet Address"
								bind:value={formData.wallet_address}
								disabled={formData.currencyType !== 'crypto'}
							/>
							{#if modalState.errors.wallet_address}
								<span class="error-message">{modalState.errors.wallet_address}</span>
							{/if}
						</div>
					</div>

					<!-- <div class="form-group">
						<input
							type="text"
							class="form-control"
							placeholder="Transaction ID (if crypto)"
							bind:value={formData.transactionId}
							disabled={formData.currencyType !== 'crypto'}
						/>
					</div> -->

					<div class="form-group">
						<textarea
							class="form-control {modalState.errors.details ? 'error' : ''}"
							placeholder="Additional Information *"
							bind:value={formData.details}
							rows="3"
						></textarea>
						{#if modalState.errors.details}
							<span class="error-message">{modalState.errors.details}</span>
						{/if}
					</div>

					<div class="form-group">
						<label class="file-upload-label">
							<input type="file" on:change={handleFileUpload} multiple class="file-upload-input" />
							<span class="file-upload-text">Upload Evidence (screenshots, documents)</span>
						</label>
						<small class="file-hint">Max file size: 10MB. Supported formats: JPG, PNG, PDF</small>
						{#if modalState.errors.evidence}
							<span class="error-message">{modalState.errors.evidence}</span>
						{/if}
						{#if formData.evidence && formData.evidence.length > 0}
							<div class="file-preview">
								<strong>Selected files:</strong>
								<ul>
									{#each Array.from(formData.evidence) as file}
										<li>{file.name} ({(file.size / 1024 / 1024).toFixed(2)}MB)</li>
									{/each}
								</ul>
							</div>
						{/if}
					</div>

					<div class="form-group checkbox-group {modalState.errors.agreeTerms ? 'error' : ''}">
						<input type="checkbox" id="agreeTerms" bind:checked={formData.agreeTerms} />
						<label for="agreeTerms"
							>I confirm this report is truthful to the best of my knowledge *</label
						>
						{#if modalState.errors.agreeTerms}
							<span class="error-message">{modalState.errors.agreeTerms}</span>
						{/if}
					</div>

					{#if modalState.errors.submit}
						<div class="error-message submit-error">{modalState.errors.submit}</div>
					{/if}

					<button type="submit" disabled={isSubmitting} class="submit-btn">
						{#if isSubmitting}
							Submitting...
						{:else}
							Submit Report
						{/if}
					</button>
				</form>
			{/if}
		</div>
	</div>
{/if}

<style>
	.form {
		display: flex;
		flex-direction: column;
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
		background-color: rgba(0, 0, 0, 0.7);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 1000;
		padding: 1rem;
	}

	.modal-content {
		background: white;
		border-radius: 1rem;
		width: 100%;
		max-width: 800px;
		max-height: 90vh;
		overflow-y: auto;
		padding: 2rem;
		position: relative;
	}

	.modal-close {
		position: absolute;
		top: 1rem;
		right: 1rem;
		background: none;
		border: none;
		font-size: 1.5rem;
		cursor: pointer;
		color: #8b8989;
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
		margin: 0 auto;
	}

	/* Form styling to match original */
	.header {
		margin-bottom: 2rem;
	}

	.heading {
		font-size: 1.5rem;
		color: var(--primary-color);
		margin-bottom: 0.5rem;
	}

	.description {
		color: #8b8989;
		font-size: 1rem;
	}

	.form-row {
		display: flex;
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
	select,
	.form-control::placeholder {
		color: #8b8989 !important;
		appearance: none;
	}

	select.form-control {
		background-image: url('/selectarrow.svg');
		background-position: 95%;
		background-repeat: no-repeat;
	}

	option {
		color: #8b8989;
	}

	/* File upload styling */
	.file-upload-label {
		display: block;
		cursor: pointer;
	}

	.file-upload-input {
		display: none;
	}

	.file-upload-text {
		display: block;
		padding: 0.94rem 1.13rem;
		border: 0.06rem solid #c1c1c1;
		border-radius: 6.25rem;
		font-size: var(--font-size-16);
		color: #8b8989;
		background-color: #fff;
		font-weight: 300;
	}

	.file-hint {
		display: block;
		margin-top: 0.5rem;
		color: #8b8989;
		font-size: 0.8rem;
	}

	.file-preview {
		margin-top: 0.5rem;
		font-size: 0.8rem;
		color: #8b8989;
	}

	.file-preview ul {
		padding-left: 1rem;
		margin-top: 0.3rem;
	}

	/* Checkbox styling */
	.checkbox-group {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.checkbox-group input[type='checkbox'] {
		width: 1rem;
		height: 1rem;
	}

	.checkbox-group label {
		font-size: 0.9rem;
		color: #8b8989;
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
		.modal-content {
			padding: 1.5rem;
		}

		.form-control {
			padding: 0.44rem 0.81rem;
			font-size: 0.63rem;
		}

		.submit-btn {
			padding: 0.33rem 1.13rem;
			font-size: var(--font-size-10);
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
		.form-control {
			padding: 0.64rem 1.13rem;
			font-size: var(--font-size-14);
		}
	}
</style>
