<script>
	import ReportForm from '$lib/components/ReportForm.svelte';
	import Wrapper from '$lib/components/Wrapper.svelte';
	export let data;
</script>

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
<ReportForm />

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
	}
</style>
