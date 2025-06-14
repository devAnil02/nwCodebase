<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	export let data;
</script>

<!-- blacklist
: 
companies
: 
Array(4)
0
: 
createdAt
: 
"2025-06-13T05:53:14.128Z"
description
: 
"Promised 300% returns on crypto investments within 30 days. Victims reported being unable to withdraw funds after initial deposits. Website suddenly went offline in March 2023."
documentId
: 
"x3wcwl7r4ttnye3vov2qgs57"
id
: 
2
logo
: 
{id: 59, documentId: 'f6enmf3yk4t8n0gq80xfabah', name: 'image.png', alternativeText: null, caption: null, …}
losses
: 
"$3.2M+"
name
: 
"CryptoFuture Investments"
publishedAt
: 
"2025-06-13T05:53:14.145Z"
reported
: 
"142 times"
tags
: 
(2) [{…}, {…}]
updatedAt
: 
"2025-06-13T05:53:14.128Z"
[[Prototype]]
: 
Object
1
: 
{id: 9, documentId: 'neaokvaz3wd8eqhov2wqvcct', name: 'IRS Tax Department', description: 'Callers threaten arrest for unpaid taxes unless im…cy. Uses spoofed caller IDs to appear legitimate.', reported: '412 times ', …}
2
: 
{id: 4, documentId: 'pptw56dxihhr11hx7ug301dz', name: 'TradeMaster Pro', description: 'Fake forex trading platform that manipulates chart… Aggressive sales tactics with fake testimonials.', reported: '89 times', …}
3
: 
{id: 6, documentId: 'ukl2y9bxmeuzkozqblln2pdr', name: 'Microsoft Tech Support', description: 'Callers claim to be from Microsoft reporting virus…ecessary services. Often targets elderly victims.', reported: '328 times ', …}
length
: 
4
[[Prototype]]
: 
Array(0)
description
: 
"We maintain this list to protect consumers from fraudulent businesses and scam websites. These entities have been reported multiple times for unethical practices, financial scams, or failure to deliver promised services. Always verify before engaging with unknown companies.\n"
heading
: 
"Blacklisted Companies & Websites"
id
: 
4
[[Prototype]]
: 
Object
blacklist_imposter
: 
companies
: 
Array(4)
0
: 
{id: 9, documentId: 'neaokvaz3wd8eqhov2wqvcct', name: 'IRS Tax Department', description: 'Callers threaten arrest for unpaid taxes unless im…cy. Uses spoofed caller IDs to appear legitimate.', reported: '412 times ', …}
1
: 
{id: 2, documentId: 'x3wcwl7r4ttnye3vov2qgs57', name: 'CryptoFuture Investments', description: 'Promised 300% returns on crypto investments within…its. Website suddenly went offline in March 2023.', reported: '142 times', …}
2
: 
{id: 6, documentId: 'ukl2y9bxmeuzkozqblln2pdr', name: 'Microsoft Tech Support', description: 'Callers claim to be from Microsoft reporting virus…ecessary services. Often targets elderly victims.', reported: '328 times ', …}
3
: 
{id: 4, documentId: 'pptw56dxihhr11hx7ug301dz', name: 'TradeMaster Pro', description: 'Fake forex trading platform that manipulates chart… Aggressive sales tactics with fake testimonials.', reported: '89 times', …}
length
: 
4 -->

<section class="blacklist">
	<Wrapper>
		<div class="header">
			<div class="heading">{data.blacklist.heading}</div>
			<div class="description">
				{data.blacklist.description}
			</div>
		</div>

		<div class="companies">
			{#each data.blacklist.companies as company}
				<div class="card">
					<img src={company.logo} alt={company.name} />
					<div class="details">
						<div class="title">{company.name}</div>
						<div class="meta">Reported: {company.reported} | Losses: {company.losses}</div>
						<div class="description">
							{company.description}
						</div>
						<div class="tags">
							{#each company.tags as tag}
								<span class="tag">{tag.label}</span>
							{/each}
						</div>
					</div>
					<button class="book-btn">Report This Company</button>
				</div>
			{/each}
		</div>
	</Wrapper>
</section>

<section class="blacklist imposters">
	<Wrapper>
		<div class="header">
			<div class="heading">{data.blacklist_imposter.heading}</div>
			<div class="description">
				{data.blacklist_imposter.description}
			</div>
		</div>

		<div class="companies">
			{#each data.blacklist_imposter.companies as company}
				<div class="card">
					<img src={company.logo} alt={company.name} />
					<div class="details">
						<div class="title">{company.name}</div>
						<div class="meta">Reported: {company.reported} | Losses: {company.losses}</div>
						<div class="description">
							{company.description}
						</div>
						<div class="tags">
							{#each company.tags as tag}
								<span class="tag">{tag.label}</span>
							{/each}
						</div>
					</div>
					<button class="book-btn">Report This Company</button>
				</div>
			{/each}
		</div>
	</Wrapper>
</section>

<section class="fraud-tools">
	<Wrapper>
		<div class="header">
			<div class="heading">{data.fraud_tool.heading}</div>
			<div class="description">
				{data.fraud_tool.heading}
			</div>
		</div>

		<div class="tools-grid">
			{#each data.fraud_tool.tools as tool}
				<div class="tool-card">
					<img src={tool.icon} alt={tool.title} class="icon" />
					<div class="title">{tool.title}</div>
					<div class="description">
						{tool.description}
					</div>
					<button class="tool-btn">Check a Website</button>
				</div>
			{/each}
		</div>
	</Wrapper>
</section>

<section id="report-form" class="report">
	<Wrapper>
		<div class="header">
			<div class="heading">Report Scam/Fraud</div>
			<div class="description">
				Help us protect others by reporting scams you've encountered. Your report will be added to
				our database and shared with law enforcement agencies worldwide.
			</div>
		</div>

		<form action="" class="form">
			<input type="text" class="input" name="first-name" placeholder="First Name" required />
			<input type="text" class="input" name="last-name" placeholder="Last Name" required />
			<input type="email" class="input" name="email" placeholder="Email Address" required />
			<input type="tel" class="input" name="mobile-no" placeholder="Phone Number (optional)" />

			<select class="input" name="scam-type" required>
				<option value="">Select Scam Type</option>
				<option value="crypto">Cryptocurrency Scam</option>
				<option value="investment">Investment Fraud</option>
				<option value="romance">Romance Scam</option>
				<option value="tech-support">Tech Support Scam</option>
				<option value="phishing">Phishing</option>
				<option value="other">Other</option>
			</select>
			<input type="text" class="input" name="scammer-name" placeholder="Scammer/Business Name" />
			<input type="url" class="input" name="website" placeholder="Website URL (if applicable)" />
			<input type="text" class="input" name="contact-method" placeholder="How they contacted you" />

			<select class="input" name="currency-type" required>
				<option value="">Currency Type</option>
				<option value="usd">US Dollars</option>
				<option value="crypto">Cryptocurrency</option>
				<option value="other">Other</option>
			</select>
			<input
				type="number"
				class="input"
				name="amount-lost"
				placeholder="Amount Lost"
				min="0"
				step="0.01"
			/>
			<input
				type="text"
				class="input"
				name="transaction-id"
				placeholder="Transaction ID (if crypto)"
			/>
			<input
				type="text"
				class="input"
				name="wallet-address"
				placeholder="Recipient Wallet Address"
			/>

			<div class="form-section full-width">
				<h3>Additional Information</h3>
				<textarea
					class="input textarea"
					name="details"
					placeholder="Please provide details about what happened, including dates, communication methods, and any evidence you have (screenshots, emails, etc.)"
				></textarea>
				<div class="file-upload">
					<label for="evidence">Upload Evidence (screenshots, documents)</label>
					<input type="file" id="evidence" name="evidence" multiple />
				</div>
			</div>

			<div class="form-footer">
				<label class="checkbox">
					<input type="checkbox" required /> I confirm this report is truthful to the best of my knowledge
				</label>
				<button type="submit" class="submit-btn">Submit Report</button>
			</div>
		</form>
	</Wrapper>
</section>

<style>
	.blacklist,
	.fraud-tools {
		padding: clamp(3rem, 3vw, 6rem) 0;
	}

	.blacklist {
		background-color: var(--secondary-color);
	}
	.imposters {
		background-color: #fff;
	}

	.fraud-tools {
		background-color: var(--secondary-color);
	}

	.header {
		/* max-width: 800px; */
		margin-bottom: 3rem;
	}

	.heading {
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 700;
		color: var(--primary-color);
		margin-bottom: 1rem;
		line-height: 1.2;
	}

	.description {
		font-size: 1.125rem;
		line-height: 1.6;
		color: gray;
	}

	.companies {
		display: grid;
		gap: 2rem;
		min-height: 600px;
		max-height: 80vh;
		padding: 5px;
		overflow-y: scroll;
	}

	.card {
		height: fit-content;
		display: flex;
		background: white;
		border-radius: 1rem;
		overflow: hidden;
		box-shadow:
			0 4px 6px -1px rgba(0, 0, 0, 0.1),
			0 2px 13px -1px rgba(0, 0, 0, 0.08);
		transition:
			transform 0.3s ease,
			box-shadow 0.3s ease;
		max-height: 300px;
	}

	.card:hover {
		transform: translateY(-4px);
		box-shadow:
			0 10px 15px -3px rgba(0, 0, 0, 0.1),
			0 4px 6px -2px rgba(0, 0, 0, 0.05);
	}

	.card img {
		max-width: 380px;
		height: 100%;
		aspect-ratio: 1;
		object-fit: cover;
	}

	.details {
		padding: 2rem;
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.title {
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--color-dark);
		margin-bottom: 0.5rem;
	}

	.meta {
		font-size: 0.875rem;
		color: var(--blue-color);
		font-weight: 500;
		margin-bottom: 1rem;
	}

	.details .description {
		font-size: 1rem;
		margin-bottom: 1rem;
		flex-grow: 1;
	}

	.tags {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
		margin-bottom: 1rem;
	}

	.tag {
		font-size: 0.75rem;
		font-weight: 600;
		padding: 0.25rem 0.75rem;
		border-radius: 9999px;
	}

	.book-btn {
		background-color: var(--blue-color);
		color: white;
		border: none;
		padding: 0.75rem 1.5rem;
		font-size: 1.2rem;
		font-weight: 600;
		max-width: 200px;
		cursor: pointer;
		transition: background-color 0.3s;
	}

	.book-btn:hover {
		background-color: var(--primary-color);
	}

	.tools-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 2rem;
	}

	.tool-card {
		background: white;
		border-radius: 1rem;
		padding: 2rem;
		box-shadow:
			0 4px 6px -1px rgba(0, 0, 0, 0.1),
			0 2px 4px -1px rgba(0, 0, 0, 0.06);
		transition: transform 0.3s ease;
		display: flex;
		flex-direction: column;
	}

	.tool-card:hover {
		transform: translateY(-5px);
	}

	.tool-card .icon {
		width: 40px;
		height: 40px;
		font-size: 2.5rem;
		margin-bottom: 1rem;
	}

	.tool-card .title {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 1rem;
	}

	.tool-card .description {
		font-size: 1rem;
		margin-bottom: 1rem;
		flex-grow: 1;
	}

	.tool-btn {
		align-self: flex-start;
		background-color: var(--blue-color);
		color: white;
		border: none;
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		font-weight: 600;
		border-radius: 0.5rem;
		cursor: pointer;
		transition: background-color 0.3s;
	}

	.tool-btn:hover {
		background-color: var(--primary-color);
	}

	.report {
		padding: clamp(3rem, 3vw, 6rem) 0;
		/* background-color: var(--secondary-color); */
	}

	.form {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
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
		.card {
			flex-direction: column;
			max-height: fit-content;
		}

		.card img {
			width: 100% !important;
			max-width: 100%;
			height: 200px;
		}
		.card .book-btn {
			width: 100%;
			max-width: 100%;
			padding-block: 1rem;
			text-align: center;
		}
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

		.details {
			padding: 1.5rem;
		}

		.title {
			font-size: 1.25rem;
		}

		.book-btn,
		.tool-btn,
		.submit-btn {
			width: 100%;
			text-align: center;
		}
	}
</style>
