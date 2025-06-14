<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';

	const handleReportButtonClick = () => {
		if ($page.url.pathname === '/safety') {
			window.location.hash = 'report-form';
		} else {
			toggleModal();
		}
	};

	// Modal state
	let showModal = false;
	let modalKey = 0; // Used to force re-render

	// Form data
	let formData = {
		firstName: '',
		lastName: '',
		email: '',
		phone: '',
		scamType: '',
		scammerName: '',
		website: '',
		contactMethod: '',
		currencyType: '',
		amountLost: '',
		transactionId: '',
		walletAddress: '',
		details: '',
		evidence: null,
		agreeTerms: false
	};

	// Open/close modal
	const toggleModal = (e) => {
		showModal = !showModal;
		modalKey += 1; // Force re-render
		if (showModal) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
	};

	// Handle form submission
	const handleSubmit = (e) => {
		e.preventDefault();
		// Process form data here
		// Close modal after submission
		toggleModal();
		// Reset form
		formData = {
			firstName: '',
			lastName: '',
			email: '',
			phone: '',
			scamType: '',
			scammerName: '',
			website: '',
			contactMethod: '',
			currencyType: '',
			amountLost: '',
			transactionId: '',
			walletAddress: '',
			details: '',
			evidence: null,
			agreeTerms: false
		};
	};

	// Handle file upload
	const handleFileUpload = (e) => {
		formData.evidence = e.target.files;
	};
</script>

<button on:click={handleReportButtonClick} class="btn report-btn btn-secondary btn-md font-300">
	Report a Scam Now
</button>

<!-- Modal Overlay -->
{#if showModal}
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
			<div class="header">
				<h2 class="heading">Report Scam/Fraud</h2>
				<p class="description">
					Help us protect others by reporting scams you've encountered. Your report will be added to
					our database and shared with law enforcement agencies worldwide.
				</p>
			</div>
			<form on:submit|preventDefault={handleSubmit} class="form">
				<div class="form-group">
					<label for="firstName">First Name</label>
					<input
						type="text"
						id="firstName"
						class="input"
						bind:value={formData.firstName}
						required
					/>
				</div>

				<div class="form-group">
					<label for="lastName">Last Name</label>
					<input type="text" id="lastName" class="input" bind:value={formData.lastName} required />
				</div>

				<div class="form-group">
					<label for="email">Email Address</label>
					<input type="email" id="email" class="input" bind:value={formData.email} required />
				</div>

				<div class="form-group">
					<label for="phone">Phone Number (optional)</label>
					<input type="tel" id="phone" class="input" bind:value={formData.phone} />
				</div>

				<div class="form-group">
					<label for="scamType">Scam Type</label>
					<select id="scamType" class="input" bind:value={formData.scamType} required>
						<option value="">Select Scam Type</option>
						<option value="crypto">Cryptocurrency Scam</option>
						<option value="investment">Investment Fraud</option>
						<option value="romance">Romance Scam</option>
						<option value="tech-support">Tech Support Scam</option>
						<option value="phishing">Phishing</option>
						<option value="other">Other</option>
					</select>
				</div>

				<div class="form-group">
					<label for="scammerName">Scammer/Business Name</label>
					<input type="text" id="scammerName" class="input" bind:value={formData.scammerName} />
				</div>

				<div class="form-group">
					<label for="website">Website URL (if applicable)</label>
					<input type="url" id="website" class="input" bind:value={formData.website} />
				</div>

				<div class="form-group">
					<label for="contactMethod">How they contacted you</label>
					<input type="text" id="contactMethod" class="input" bind:value={formData.contactMethod} />
				</div>

				<div class="form-group">
					<label for="currencyType">Currency Type</label>
					<select id="currencyType" class="input" bind:value={formData.currencyType} required>
						<option value="">Currency Type</option>
						<option value="usd">US Dollars</option>
						<option value="crypto">Cryptocurrency</option>
						<option value="other">Other</option>
					</select>
				</div>

				<div class="form-group">
					<label for="amountLost">Amount Lost</label>
					<input
						type="number"
						id="amountLost"
						class="input"
						bind:value={formData.amountLost}
						min="0"
						step="0.01"
					/>
				</div>

				<div class="form-group">
					<label for="transactionId">Transaction ID (if crypto)</label>
					<input type="text" id="transactionId" class="input" bind:value={formData.transactionId} />
				</div>

				<div class="form-group">
					<label for="walletAddress">Recipient Wallet Address</label>
					<input type="text" id="walletAddress" class="input" bind:value={formData.walletAddress} />
				</div>

				<div class="form-group full-width">
					<h3>Additional Information</h3>
					<label for="details">Details</label>
					<textarea
						id="details"
						class="input textarea"
						bind:value={formData.details}
						placeholder="Please provide details about what happened..."
					></textarea>
				</div>

				<div class="form-group full-width">
					<label for="evidence">Upload Evidence (screenshots, documents)</label>
					<input type="file" id="evidence" on:change={handleFileUpload} multiple />
					<small class="file-hint">Max file size: 10MB. Supported formats: JPG, PNG, PDF</small>
				</div>

				<div class="form-footer full-width">
					<div class="checkbox-group">
						<input type="checkbox" id="agreeTerms" bind:checked={formData.agreeTerms} required />
						<label for="agreeTerms"
							>I confirm this report is truthful to the best of my knowledge</label
						>
					</div>
					<button type="submit" class="submit-btn">Submit Report</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<style>
	/* Base Styles */
	:global(body.modal-open) {
		overflow: hidden;
	}

	/* Modal Styles */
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
		z-index: 1002;
		padding: 1rem;
		overflow-y: auto;
		backdrop-filter: blur(5px);
	}

	.modal-content {
		background: white;
		border-radius: 12px;
		width: 100%;
		max-width: min(900px, 95vw);
		max-height: 90vh;
		overflow-y: auto;
		padding: 2rem;
		position: relative;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
	}

	.modal-close {
		position: absolute;
		top: 1rem;
		right: 1rem;
		background: none;
		border: none;
		font-size: 1.5rem;
		cursor: pointer;
		color: var(--gray-700);
		padding: 0.5rem;
		line-height: 1;
		width: 2.5rem;
		height: 2.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		transition: background-color 0.2s;
	}

	.modal-close:hover {
		background-color: rgba(0, 0, 0, 0.05);
	}

	/* Form Styles */
	.header {
		margin-bottom: 2rem;
		padding-right: 2rem;
	}

	.heading {
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 700;
		color: var(--primary-color);
		margin-bottom: 1rem;
		line-height: 1.2;
	}

	.description {
		font-size: 1rem;
		line-height: 1.6;
		color: var(--gray-600);
	}

	.form {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.form-group label {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--gray-700);
	}

	.full-width {
		grid-column: 1 / -1;
	}

	.input {
		padding: 0.875rem 1.25rem;
		border: 1px solid var(--border-color);
		border-radius: 0.5rem;
		font-size: 1rem;
		transition: all 0.3s;
		width: 100%;
		background-color: white;
	}

	.input:focus {
		outline: none;
		border-color: var(--blue-color);
		box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
	}

	select.input {
		appearance: none;
		background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
		background-repeat: no-repeat;
		background-position: right 1rem center;
		background-size: 1rem;
	}

	.textarea {
		min-height: 150px;
		resize: vertical;
	}

	input[type='file'] {
		margin-top: 0.5rem;
		padding: 0.5rem;
		border: 1px dashed var(--border-color);
		border-radius: 0.5rem;
		width: 100%;
	}

	.file-hint {
		display: block;
		margin-top: 0.25rem;
		color: var(--gray-500);
		font-size: 0.75rem;
	}

	.checkbox-group {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		margin-bottom: 1rem;
	}

	.checkbox-group input[type='checkbox'] {
		margin-top: 0.25rem;
		flex-shrink: 0;
	}

	.checkbox-group label {
		font-size: 0.875rem;
		color: var(--gray-700);
		line-height: 1.4;
	}

	.form-footer {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-top: 1rem;
	}

	.submit-btn {
		background-color: var(--blue-color);
		color: white;
		border: none;
		padding: 1rem 2rem;
		font-size: 1rem;
		font-weight: 600;
		border-radius: 0.5rem;
		cursor: pointer;
		transition: all 0.3s;
		width: 100%;
	}

	.submit-btn:hover {
		background-color: var(--blue-color-dark);
		transform: translateY(-1px);
		box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
	}

	/* Responsive Styles */
	@media (min-width: 640px) {
		.form {
			grid-template-columns: repeat(2, 1fr);
		}

		.form-footer {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}

		.submit-btn {
			width: auto;
		}
	}

	@media (min-width: 768px) {
		.modal-content {
			padding: 2.5rem;
		}

		.form {
			gap: 1.5rem;
		}
	}

	@media (max-width: 480px) {
		.modal-content {
			padding: 1.5rem;
		}
		.form {
			gap: 1rem;
			h3 {
				font-size: 1rem;
			}
		}

		.header {
			margin-bottom: 1.5rem;
		}
		.heading {
			font-size: 1.3rem;
		}
		.description {
			font-size: 0.8rem;
		}
		.input {
			font-size: 0.9rem;
			padding: 0.5rem 1rem;
			border-radius: 0.4rem;
		}
		.form-group {
			gap: 0.3rem;
		}
		.form-group label {
			font-size: 0.75rem;
		}
		.submit-btn {
			font-size: 0.9rem;
			padding: 0.6rem 1.2rem;
		}
		.checkbox-group label {
			font-size: 0.8rem;
		}

		input[type='file'] {
			padding: 0.75rem;
		}
	}
	@media (max-width: 767px) {
		.report-btn {
			display: none;
		}
	}
</style>
