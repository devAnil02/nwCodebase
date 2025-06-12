<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
</script>

<section class="blacklist">
	<Wrapper>
		<div class="header">
			<div class="heading">Blacklisted Companies & Websites</div>
			<div class="description">
				We maintain this list to protect consumers from fraudulent businesses and scam websites.
				These entities have been reported multiple times for unethical practices, financial scams,
				or failure to deliver promised services. Always verify before engaging with unknown
				companies.
			</div>
		</div>

		<div class="companies">
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Crypto scam"
				/>
				<div class="details">
					<div class="title">CryptoFuture Investments</div>
					<div class="meta">Reported: 142 times | Losses: $3.2M+</div>
					<div class="description">
						Promised 300% returns on crypto investments within 30 days. Victims reported being
						unable to withdraw funds after initial deposits. Website suddenly went offline in March
						2023.
					</div>
					<div class="tags">
						<span class="tag crypto">Cryptocurrency</span>
						<span class="tag ponzi">Ponzi Scheme</span>
					</div>
				</div>
				<button class="book-btn">Report This Company</button>
			</div>
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Fake trading platform"
				/>
				<div class="details">
					<div class="title">TradeMaster Pro</div>
					<div class="meta">Reported: 89 times | Losses: $1.7M+</div>
					<div class="description">
						Fake forex trading platform that manipulates charts to show false profits. Withdrawals
						are blocked under various pretexts. Aggressive sales tactics with fake testimonials.
					</div>
					<div class="tags">
						<span class="tag forex">Forex Trading</span>
						<span class="tag fake">Fake Platform</span>
					</div>
				</div>
				<button class="book-btn">Report This Company</button>
			</div>
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Fake job scam"
				/>
				<div class="details">
					<div class="title">EliteCareer Solutions</div>
					<div class="meta">Reported: 214 times | Losses: $420K+</div>
					<div class="description">
						Job scam targeting recent graduates with fake remote positions. Requires upfront payment
						for "training materials" and background checks. Disappears after payment is made.
					</div>
					<div class="tags">
						<span class="tag job">Job Scam</span>
						<span class="tag advance-fee">Advance Fee</span>
					</div>
				</div>
				<button class="book-btn">Report This Company</button>
			</div>
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Romance scam"
				/>
				<div class="details">
					<div class="title">DreamConnections Dating</div>
					<div class="meta">Reported: 176 times | Losses: $2.8M+</div>
					<div class="description">
						Romance scam operation using fake profiles to build relationships, then requesting money
						for emergencies. Uses AI-generated photos and sophisticated chatbots to appear genuine.
					</div>
					<div class="tags">
						<span class="tag romance">Romance Scam</span>
						<span class="tag ai">AI Profiles</span>
					</div>
				</div>
				<button class="book-btn">Report This Company</button>
			</div>
		</div>
	</Wrapper>
</section>

<section class="blacklist imposters">
	<Wrapper>
		<div class="header">
			<div class="heading">Blacklisted Imposters & Copycats</div>
			<div class="description">
				These individuals and groups impersonate legitimate businesses, celebrities, or government
				officials to defraud victims. They often use sophisticated spoofing techniques to appear
				authentic.
			</div>
		</div>

		<div class="companies">
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Tech support scam"
				/>
				<div class="details">
					<div class="title">Microsoft Tech Support</div>
					<div class="meta">Reported: 328 times | Losses: $1.2M+</div>
					<div class="description">
						Callers claim to be from Microsoft reporting viruses on your computer. They request
						remote access and payment for unnecessary services. Often targets elderly victims.
					</div>
					<div class="tags">
						<span class="tag tech">Tech Support</span>
						<span class="tag phishing">Phishing</span>
					</div>
				</div>
				<button class="book-btn">Report This Scammer</button>
			</div>
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="IRS scam"
				/>
				<div class="details">
					<div class="title">IRS Tax Department</div>
					<div class="meta">Reported: 412 times | Losses: $2.5M+</div>
					<div class="description">
						Callers threaten arrest for unpaid taxes unless immediate payment is made via gift cards
						or cryptocurrency. Uses spoofed caller IDs to appear legitimate.
					</div>
					<div class="tags">
						<span class="tag gov">Government Impersonation</span>
						<span class="tag urgent">Urgency Tactics</span>
					</div>
				</div>
				<button class="book-btn">Report This Scammer</button>
			</div>
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Fake celebrity"
				/>
				<div class="details">
					<div class="title">Elon Musk Crypto Giveaway</div>
					<div class="meta">Reported: 587 times | Losses: $4.7M+</div>
					<div class="description">
						Fake social media accounts promising to multiply cryptocurrency sent to their wallet.
						Uses deepfake videos and hacked verified accounts to appear legitimate.
					</div>
					<div class="tags">
						<span class="tag celebrity">Celebrity Impersonation</span>
						<span class="tag giveaway">Fake Giveaway</span>
					</div>
				</div>
				<button class="book-btn">Report This Scammer</button>
			</div>
			<div class="card">
				<img
					src="https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
					alt="Bank impersonator"
				/>
				<div class="details">
					<div class="title">Bank Security Department</div>
					<div class="meta">Reported: 276 times | Losses: $3.1M+</div>
					<div class="description">
						Callers claim your account is compromised and need you to "verify" credentials or
						transfer funds to a "secure account." Uses sophisticated voice phishing techniques.
					</div>
					<div class="tags">
						<span class="tag bank">Bank Impersonation</span>
						<span class="tag vishing">Vishing</span>
					</div>
				</div>
				<button class="book-btn">Report This Scammer</button>
			</div>
		</div>
	</Wrapper>
</section>

<section class="fraud-tools">
	<Wrapper>
		<div class="header">
			<div class="heading">Fraud Prevention Tools</div>
			<div class="description">
				Protect yourself with these essential tools and resources to identify scams before they
				happen and recover funds if you've been victimized.
			</div>
		</div>

		<div class="tools-grid">
			<div class="tool-card">
				<div class="icon">🔍</div>
				<div class="title">Scam Website Checker</div>
				<div class="description">
					Verify if a website has been reported for scams before making purchases or sharing
					personal information.
				</div>
				<button class="tool-btn">Check a Website</button>
			</div>
			<div class="tool-card">
				<div class="icon">📞</div>
				<div class="title">Caller ID Verification</div>
				<div class="description">
					Our database contains thousands of reported scam phone numbers with details about their
					tactics.
				</div>
				<button class="tool-btn">Search Phone Numbers</button>
			</div>
			<div class="tool-card">
				<div class="icon">💼</div>
				<div class="title">Company Background Check</div>
				<div class="description">
					Research businesses before engaging with them. See registration details, complaints, and
					scam reports.
				</div>
				<button class="tool-btn">Search Companies</button>
			</div>
			<div class="tool-card">
				<div class="icon">🔄</div>
				<div class="title">Fund Recovery Assistance</div>
				<div class="description">
					Our partners specialize in tracing cryptocurrency transactions and recovering funds from
					scams.
				</div>
				<button class="tool-btn">Begin Recovery</button>
			</div>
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
		background-color:  var(--secondary-color);
	}
	.imposters{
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
		padding-inline: 5px;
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

	.tag.crypto {
		background: #fef3c7;
		color: #92400e;
	}
	.tag.ponzi {
		background: #fee2e2;
		color: #991b1b;
	}
	.tag.forex {
		background: #dbeafe;
		color: #1e40af;
	}
	.tag.fake {
		background: #e9d5ff;
		color: #6b21a8;
	}
	.tag.job {
		background: #ccfbf1;
		color: #0d9488;
	}
	.tag.advance-fee {
		background: #fce7f3;
		color: #9d174d;
	}
	.tag.romance {
		background: #ffedd5;
		color: #9a3412;
	}
	.tag.ai {
		background: #e0e7ff;
		color: #4338ca;
	}
	.tag.tech {
		background: #ecfccb;
		color: #3f6212;
	}
	.tag.phishing {
		background: #f5d0fe;
		color: #86198f;
	}
	.tag.gov {
		background: #bfdbfe;
		color: #1e3a8a;
	}
	.tag.urgent {
		background: #fecaca;
		color: #b91c1c;
	}
	.tag.celebrity {
		background: #fde68a;
		color: #854d0e;
	}
	.tag.giveaway {
		background: #a7f3d0;
		color: #065f46;
	}
	.tag.bank {
		background: #ddd6fe;
		color: #5b21b6;
	}
	.tag.vishing {
		background: #fbcfe8;
		color: #9d174d;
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
		.card .book-btn{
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
