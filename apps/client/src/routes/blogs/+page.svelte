<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	// Sample article data
	const articles = [
		{
			id: 1,
			title: 'Romance Scam Warning',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog1.png',
			duration: '9 min read'
		},
		{
			id: 2,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read'
		},
		{
			id: 3,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read'
		},
		{
			id: 4,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read'
		},
		{
			id: 5,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read'
		}
	];

	let categories = [
		{
			id: 1,
			name: 'Finance',
			slug: 'finance'
		},
		{
			id: 2,
			name: 'Technology',
			slug: 'technology'
		},
		{
			id: 3,
			name: 'Health',
			slug: 'health'
		},
		{
			id: 4,
			name: 'Education',
			slug: 'education'
		},
		{
			id: 5,
			name: 'Entertainment',
			slug: 'entertainment'
		},
		{
			id: 6,
			name: 'Travel',
			slug: 'travel'
		},
		{
			id: 7,
			name: 'Lifestyle',
			slug: 'lifestyle'
		},
		{
			id: 8,
			name: 'Politics',
			slug: 'politics'
		}
	];
</script>

<Wrapper>
	<section class="banner" role="banner">
		<div>
			<span>
				<h1>Our Blog</h1>
				<h4>Spot the Scam Before It Spots You: Protecting Yourself in a Digital World</h4>
				<p>
					Online scams are becoming more convincing and widespread than ever — from fake job offers
					and phishing emails to investment frauds and impersonation tricks. Scammers prey on trust,
					urgency, and fear to exploit innocent victims.
				</p>
			</span>
			<img src="blog-banner.svg" alt="blog banner" width="100%" />
		</div>
	</section>
	<!-- featured articles -->

	<section class="featured_articles">
		<div>
			<h2>Featured Articles</h2>
			<div class="articles">
				{#each articles.slice(0, 2) as article}
					<div class="article" key={article.id}>
						<img src={article.image} alt={article.title} width="100%" />
						<div class="article-content">
							<h3><a href={article.url}>{article.title}</a></h3>
							<p>{article.excerpt}</p>
							<span>Published: {article.date} {article.duration} </span>
						</div>
					</div>
				{/each}
			</div>
		</div>
		<div class="sidebar">
			<section class="search-bar">
				<input type="text" placeholder="Search articles" />
				<img src="/images/search.svg" alt="Search Icon" />
			</section>

			<section class="filters">
				<h4>Categories</h4>
				<div class="chips">
					{#each categories as category}
						<a href="/blogs/category/{category.slug}" class="chip">{category.name}</a>
					{/each}
				</div>
				<br />
				<h4>Tags</h4>
				<div class="chips">
					{#each categories as category}
						<a href="/blogs/category/{category.slug}" class="chip">{category.name}</a>
					{/each}
				</div>
			</section>
		</div>
	</section>

	<div class="latest_articles">
		<section class="left_section">
			<h2>Latest Articles</h2>
			<div class="articles">
				{#each articles as article (article.id)}
					<div class="article" key={article.id}>
						<div>
							<img src={article.image} alt={article.title} />
						</div>
						<div class="article-content">
							<h3><a href={`/blogs/${article.slug}`}>{article.title}</a></h3>
							<p>{article.excerpt}</p>
							<span>Published: {article.date} {article.duration} </span>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<section class="right_section">
			<h4>Popular Blogs</h4>
			<div class="articles">
				{#each articles as article (article.id)}
					<div class="article" key={article.id}>
						<div>
							<img src={article.image} alt={article.title} />
						</div>
						<div class="article-content">
							<h3><a href={`/blogs/${article.slug}`}>{article.title}</a></h3>
							<small>{article.excerpt}</small>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</div>
</Wrapper>

<style>
	.banner {
		background-color: #f9f9f9;
		padding: clamp(3rem, 3vw, 0rem);
		div {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			align-items: center;
			gap: 3rem;
			h1 {
				color: var(--blue-color);
				font-weight: normal;
			}
			h4 {
				font-size: var(--font-size-24);
				font-weight: normal;
				margin-block: 0.5rem;
			}
		}
	}
	.articles {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1rem;
		.article {
			overflow: hidden;
			border: 1px solid #dadada;
			border-radius: 4rem;
			.article-content {
				padding: 1rem 2rem;
				h3 {
					font-size: var(--font-size-22);
				}
				p {
					margin-block: 1rem;
				}
				span {
					color: #385173;
					font-size: var(--font-size-14);
				}
			}
			&:hover a {
				color: var(--blue-color);
			}
		}
	}

	.featured_articles {
		display: grid;
		grid-template-columns: 70% 30%;
		gap: 1rem;

		padding-top: 3rem;
		h2 {
			color: var(--blue-color);
			font-weight: normal;
			margin-bottom: 1.5rem;
		}
	}

	.sidebar {
		.search-bar {
			margin-bottom: 1rem;
			input {
				background-color: #f9f9f9;
				width: 100%;
				font-size: var(--font-size-16);
				padding: 0.8rem 1rem;
				border: none;
				outline: none;
				border-radius: 4rem;
				box-shadow: 0 0 0 1px #dadada;
				transition: all 0.3s ease-in-out;
				box-sizing: border-box;
			}

			/* Search svg icon */
			img {
				width: 24px;
				height: 24px;
				position: absolute;
				right: 1rem;
				top: 50%;
				transform: translateY(-50%);
			}
			position: relative;
		}

		.filters {
			border: 1px solid var(--border-color);
			background-color: #dff3ff;
			padding: clamp(0.8rem, 3vw, 1.5rem);

			border-radius: 1.5rem;
			h4 {
				color: var(--blue-color);
				font-weight: normal;
				font-size: clamp(18px, 2vw, 26px);
			}

			.chips {
				display: flex;
				flex-wrap: wrap;
				gap: 0.5rem;
				margin-top: 1rem;

				.chip {
					background-color: var(--white-color);
					padding: 0.8rem 1rem;
					border-radius: 4rem;
					border: 1px solid var(--blue-color);
					color: var(--blue-color);
					font-size: var(--font-size-14);
					font-weight: 500;

					box-shadow: 0 0 0 1px #dadada;
					transition: all 0.3s ease-in-out;
					box-sizing: border-box;
				}
			}
		}
	}

	.latest_articles {
		display: grid;
		grid-template-columns: 70% 30%;
		gap: 1rem;

		margin-top: 2rem;

		.left_section {
			h2 {
				color: var(--blue-color);
				font-weight: normal;
				font-size: clamp(1.5rem, 2vw, 2rem);

				margin-bottom: 1rem;
			}
			.articles {
				grid-template-columns: 1fr;
				overflow: hidden;

				.article {
					display: flex;
					border-radius: 2rem;
					max-height: 200px;
					img {
						width: 100%;
						object-fit: cover;
					}
				}
			}
		}

		.right_section {
			h4 {
				color: var(--blue-color);
				font-weight: normal;
				font-size: clamp(18px, 2vw, 26px);

				margin-bottom: 1rem;
			}
			.articles {
				.article {
					display: flex;
					border-radius: 1rem;
					width: 100%;
					div {
						width: 40%;
						img {
							height: 100%;
							width: 100%;
							object-fit: cover;
						}
					}

					.article-content {
						width: 60%;
						padding: 1rem;

						h3 {
							font-size: 1.1rem;
						}
					}
				}
			}
		}
	}
</style>
