<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import { onMount } from 'svelte';
  

  import { page } from '$app/stores';
  
  const handleReportButtonClick = () => {
    if ($page.url.pathname === '/safety') {
      // Let the browser handle the anchor navigation naturally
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
	};

	// Handle form submission
	const handleSubmit = (e) => {
		e.preventDefault();
		// Process form data here
		console.log('Form submitted:', formData);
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

<!-- Modal Trigger Button (can be placed anywhere) -->
<!-- <button  class="modal-trigger">
  Report Scam
</button> -->

<button onclick={handleReportButtonClick} class="btn btn-secondary btn-md font-300">Report a Scam Now</button>

<!-- Modal Overlay -->
{#if showModal}
	<div
		class="modal-overlay"
		role="button"
		tabindex="0"
		onclick={toggleModal}
		onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleModal()}
	>
		<div
			role="button"
			tabindex="0"
			onclick={(e) => {
				e.stopPropagation();
			}}
			class="modal-content"
			key={modalKey}
			onkeydown={(e) => e.key === 'Enter' || e.key === ' '}
		>
			<button class="modal-close" onclick={toggleModal}>×</button>
			<div class="header">
				<div class="heading">Report Scam/Fraud</div>
				<div class="description">
					Help us protect others by reporting scams you've encountered. Your report will be added to
					our database and shared with law enforcement agencies worldwide.
				</div>
			</div>
			<form onsubmit={handleSubmit} class="form">
				<input
					type="text"
					class="input"
					bind:value={formData.firstName}
					placeholder="First Name"
					required
				/>
				<input
					type="text"
					class="input"
					bind:value={formData.lastName}
					placeholder="Last Name"
					required
				/>
				<input
					type="email"
					class="input"
					bind:value={formData.email}
					placeholder="Email Address"
					required
				/>
				<input
					type="tel"
					class="input"
					bind:value={formData.phone}
					placeholder="Phone Number (optional)"
				/>

				<select class="input" bind:value={formData.scamType} required>
					<option value="">Select Scam Type</option>
					<option value="crypto">Cryptocurrency Scam</option>
					<option value="investment">Investment Fraud</option>
					<option value="romance">Romance Scam</option>
					<option value="tech-support">Tech Support Scam</option>
					<option value="phishing">Phishing</option>
					<option value="other">Other</option>
				</select>

				<input
					type="text"
					class="input"
					bind:value={formData.scammerName}
					placeholder="Scammer/Business Name"
				/>
				<input
					type="url"
					class="input"
					bind:value={formData.website}
					placeholder="Website URL (if applicable)"
				/>
				<input
					type="text"
					class="input"
					bind:value={formData.contactMethod}
					placeholder="How they contacted you"
				/>

				<select class="input" bind:value={formData.currencyType} required>
					<option value="">Currency Type</option>
					<option value="usd">US Dollars</option>
					<option value="crypto">Cryptocurrency</option>
					<option value="other">Other</option>
				</select>

				<input
					type="number"
					class="input"
					bind:value={formData.amountLost}
					placeholder="Amount Lost"
					min="0"
					step="0.01"
				/>
				<input
					type="text"
					class="input"
					bind:value={formData.transactionId}
					placeholder="Transaction ID (if crypto)"
				/>
				<input
					type="text"
					class="input"
					bind:value={formData.walletAddress}
					placeholder="Recipient Wallet Address"
				/>

				<div class="form-section full-width">
					<h3>Additional Information</h3>
					<textarea
						class="input textarea"
						bind:value={formData.details}
						placeholder="Please provide details about what happened..."
					></textarea>
					<div class="file-upload">
						<label for="evidence">Upload Evidence (screenshots, documents)</label>
						<input type="file" id="evidence" onchange={handleFileUpload} multiple />
					</div>
				</div>

				<div class="form-footer">
					<label class="checkbox">
						<input type="checkbox" bind:checked={formData.agreeTerms} required />
						I confirm this report is truthful to the best of my knowledge
					</label>
					<button type="submit" class="submit-btn">Submit Report</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<style>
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
		z-index: 1000;
		padding: 1rem;
		overflow-y: auto;
	}

	.modal-content {
		background: white;
		border-radius: 12px;
		width: 100%;
		max-width: 900px;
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
	}

	/* Keep all your existing form styles from before */
	.header {
		margin-bottom: 2rem;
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
		color: gray;
	}

	.form {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 768px) {
		.form {
			grid-template-columns: 1fr 1fr;
		}
		.full-width {
			grid-column: 1 / -1;
		}
	}

	.form {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
	}

	.form-section {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.form-section h3 {
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--dark-gray);
		margin-bottom: 0.5rem;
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

	.file-upload {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.file-upload label {
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--gray-700);
	}

	.file-upload input[type='file'] {
		font-size: 0.875rem;
	}

	.checkbox {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: var(--gray-700);
	}

	.checkbox input {
		width: 1rem;
		height: 1rem;
	}

	.form-footer {
		grid-column: 1 / -1;
		display: flex;
		justify-content: space-between;
		align-items: center;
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
		transition: background-color 0.3s;
	}

	.submit-btn:hover {
		background-color: var(--blue-color-dark);
	}

	@media (max-width: 768px) {
		.form {
			grid-template-columns: 1fr;
		}

		.form-footer {
			flex-direction: column;
			gap: 1rem;
			align-items: flex-start;
		}
	}

	@media (max-width: 480px) {
		.header {
			margin-bottom: 2rem;
		}

		.heading {
			font-size: 1.75rem;
		}

		.description {
			font-size: 1rem;
		}

		.submit-btn {
			width: 100%;
			text-align: center;
		}
	}

	/* All other existing styles remain the same */
</style>
