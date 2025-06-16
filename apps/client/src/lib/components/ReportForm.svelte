<script>
	import { fetchData } from '../../utils/fetch';

	let formData = {
		first_name: '',
		last_name: '',
		email: '',
		phone_no: '',
		scam_type: '',
		scammer_name: '',
		website: '',
		contact_method: '',
		amount_lost: '',
		wallet_address: '',
		details: '',
		evidence: null,
		agreeTerms: false
	};

	let errors = {};
	let isSubmitting = false;
	let submitSuccess = false;

	const phoneRegex = /^(\+\d{1,2}\s)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

	const validateForm = () => {
		errors = {};
		let isValid = true;

		// Validation logic for each field
		if (!formData.first_name.trim()) {
			errors.first_name = 'First name is required';
			isValid = false;
		}

		if (!formData.last_name.trim()) {
			errors.last_name = 'Last name is required';
			isValid = false;
		}

		if (!formData.email.trim()) {
			errors.email = 'Email is required';
			isValid = false;
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			errors.email = 'Please enter a valid email';
			isValid = false;
		}

		if (formData.phone_no && !phoneRegex.test(formData.phone_no)) {
			errors.phone_no = 'Please enter a valid phone number';
			isValid = false;
		}

		if (!formData.scam_type) {
			errors.scam_type = 'Please select a scam type';
			isValid = false;
		}

		if (!formData.details.trim()) {
			errors.details = 'Details are required';
			isValid = false;
		}

		if (!formData.agreeTerms) {
			errors.agreeTerms = 'You must agree to submit a truthful report';
			isValid = false;
		}

		return isValid;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) return;

		isSubmitting = true;

		try {
			delete formData.agreeTerms;
			const result = await fetchData('report-forms', {
				method: 'POST',
				body: JSON.stringify({ data: formData })
			});

			if (result.error) throw new Error(result.error);

			submitSuccess = true;
		} catch (error) {
			console.error('Submission error:', error);
			errors.submit = 'Failed to submit report. Please try again.';
		} finally {
			isSubmitting = false;
		}
	};

	const handleFileUpload = (e) => {
		formData.evidence = e.target.files;
	};
</script>

<section id="report-form" class="report">
	<div class="wrapper">
		<div class="header">
			<h2 class="heading">Report Scam/Fraud</h2>
			<p class="description">Help us protect others by reporting scams you've encountered.</p>
		</div>

		{#if submitSuccess}
			<div class="success-message">
				<h3>Thank You for Your Report!</h3>
				<p>
					Your scam report has been submitted successfully. We'll review it and add it to our
					database.
				</p>
				<div class="success-icon">✓</div>
			</div>
		{:else}
			<form on:submit={handleSubmit}>
				<div class="form-row">
					<div class="form-group">
						<input
							type="text"
							class="form-control {errors.first_name ? 'error' : ''}"
							placeholder="First Name *"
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
							placeholder="Last Name *"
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
						placeholder="Email Address *"
						bind:value={formData.email}
					/>
					{#if errors.email}
						<span class="error-message">{errors.email}</span>
					{/if}
				</div>

				<div class="form-group">
					<input
						type="tel"
						class="form-control {errors.phone_no ? 'error' : ''}"
						placeholder="Phone Number (optional)"
						bind:value={formData.phone_no}
					/>
					{#if errors.phone_no}
						<span class="error-message">{errors.phone_no}</span>
					{/if}
				</div>

				<div class="form-group">
					<select
						class="form-control {errors.scam_type ? 'error' : ''}"
						bind:value={formData.scam_type}
					>
						<option value="" selected disabled>Select Scam Type *</option>
						<option value="crypto">Cryptocurrency Scam</option>
						<option value="investment">Investment Fraud</option>
						<option value="romance">Romance Scam</option>
						<option value="tech-support">Tech Support Scam</option>
						<option value="phishing">Phishing</option>
						<option value="other">Other</option>
					</select>
					{#if errors.scam_type}
						<span class="error-message">{errors.scam_type}</span>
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
						class="form-control {errors.website ? 'error' : ''}"
						placeholder="Website URL (if applicable)"
						bind:value={formData.website}
					/>
					{#if errors.website}
						<span class="error-message">{errors.website}</span>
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
						<option value="usd">US Dollars</option>
						<option value="crypto">Cryptocurrency</option>
						<option value="other">Other</option>
					</select>
				</div> -->

				<div class="form-row">
					<div class="form-group">
						<input
							type="number"
							class="form-control {errors.amount_lost ? 'error' : ''}"
							placeholder="Amount Lost"
							bind:value={formData.amount_lost}
							min="0"
							step="0.01"
							disabled={!formData.currencyType}
						/>
						{#if errors.amount_lost}
							<span class="error-message">{errors.amount_lost}</span>
						{/if}
					</div>

					<div class="form-group">
						<input
							type="text"
							class="form-control {errors.wallet_address ? 'error' : ''}"
							placeholder="Recipient Wallet Address"
							bind:value={formData.wallet_address}
							disabled={formData.currencyType !== 'crypto'}
						/>
						{#if errors.wallet_address}
							<span class="error-message">{errors.wallet_address}</span>
						{/if}
					</div>
				</div>

				<div class="form-group">
					<textarea
						class="form-control {errors.details ? 'error' : ''}"
						placeholder="Additional Information *"
						bind:value={formData.details}
						rows="3"
					></textarea>
					{#if errors.details}
						<span class="error-message">{errors.details}</span>
					{/if}
				</div>

				<div class="form-group">
					<label class="file-upload-label">
						<input type="file" on:change={handleFileUpload} multiple class="file-upload-input" />
						<span class="file-upload-text">Upload Evidence (screenshots, documents)</span>
					</label>
					<small class="file-hint">Max file size: 10MB. Supported formats: JPG, PNG, PDF</small>
					{#if errors.evidence}
						<span class="error-message">{errors.evidence}</span>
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

				<div class="form-group checkbox-group {errors.agreeTerms ? 'error' : ''}">
					<input type="checkbox" id="agreeTerms" bind:checked={formData.agreeTerms} />
					<label for="agreeTerms"
						>I confirm this report is truthful to the best of my knowledge *</label
					>
					{#if errors.agreeTerms}
						<span class="error-message">{errors.agreeTerms}</span>
					{/if}
				</div>

				{#if errors.submit}
					<div class="error-message submit-error">{errors.submit}</div>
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
</section>

<style>
	.report {
		padding: 3rem 0;
		background-color: white;
		form {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 1.5rem;
		}
	}

	.header {
		margin-bottom: 2.94rem;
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
		text-align: center;
		padding: 2rem;
	}

	.success-message h3 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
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
		margin: 1rem auto;
	}

	textarea.form-control {
		border-radius: 2rem !important;
		resize: vertical;
		min-height: 120px;
	}

	select.form-control {
		background-image: url('/selectarrow.svg');
		background-position: 95%;
		background-repeat: no-repeat;
	}

	option {
		color: #8b8989;
	}

	.form-group {
		width: 100%;
		margin-bottom: 1.31rem;
	}

	.form-row {
		display: flex;
		gap: 1.13rem;
		width: 100%;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1.31rem;
	}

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

	@media only screen and (max-width: 767px) {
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

		.form-row {
			flex-direction: column;
			gap: 1.31rem;
		}

		.form-group:first-child,
		.form-group:nth-child(2) {
			width: 100%;
		}
	}

	@media only screen and (max-width: 767px) {
		.form-control {
			padding: 0.8rem 1rem;
			font-size: 0.9rem;
			border-radius: 50px;
		}

		.submit-btn {
			padding: 0.9rem;
			font-size: 1rem;
			width: 100%;
		}

		.heading {
			font-size: 1.5rem;
			margin-bottom: 0.75rem;
		}

		.description {
			font-size: 0.9rem;
			line-height: 1.5;
		}

		.form-group {
			margin-bottom: 1rem;
		}

		.checkbox-group {
			padding: 0.5rem;
		}

		.file-upload-text {
			padding: 0.8rem 1rem;
			font-size: 0.9rem;
		}

		.file-hint, 
		.error-message {
			font-size: 0.8rem;
		}
	}

	/* Tablet styles (768px to 1024px) */
	@media only screen and (min-width: 768px) and (max-width: 1024px) {
		.form-control {
			padding: 0.9rem 1.1rem;
			font-size: 1rem;
		}

		.submit-btn {
			padding: 1rem 1.5rem;
			font-size: 1.1rem;
		}

		.heading {
			font-size: 1.8rem;
		}

		.description {
			font-size: 1rem;
		}

		
	}
</style>
