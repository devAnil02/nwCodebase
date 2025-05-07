<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	// Sample article data
	 const articles = [
		{
			id: 1,
			title: 'Romance Scam Warning',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog1.png',
			duration: '9 min read',
			slug: 'romance-scam-warning'
		},
		{
			id: 2,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-sammer'
		},
		{
			id: 3,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		},
		{
			id: 4,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		},
		{
			id: 5,
			title: 'How We Scammed a Money Scammer',
			date: '19 OCT 2022',
			excerpt:
				'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
			image: 'blog2.png',
			duration: '9 min read',
			slug: 'how-we-scammed-a-money-scammer'
		}
	];

	let currentPage = 1;
	const perPage = 4;

	$: totalPages = Math.ceil(articles.length / perPage);
	$: paginatedArticles = articles.slice((currentPage - 1) * perPage, currentPage * perPage);

	function goToPage(page) {
		if (page >= 1 && page <= totalPages) currentPage = page;
	}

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
				{#each articles.slice(0, 2)  as article (article.id)}
					<div class="article" key={article.id}>
						<img src={article.image} alt={article.title} width="100%" />
						<div class="article-content">
							<h3><a href={`/blogs/${article.slug}`}>{article.title}</a></h3>
							<p>{article.excerpt}</p>
							<span>Published: {article.date} {article.duration} </span>
						</div>
					</div>
				{/each}
			</div>
		</div>
		<div class="sidebar">
			<section class="search-bar">
				<input type="text" placeholder="Search Blog" />
				<img src="/images/search.svg" alt="Search Icon" />
			</section>

			<section class="filters">
				<h4>Categories</h4>
				<div class="chips">
					{#each categories as category}
						<a href="/blogs/category/{category.slug}" class="chip">{category.name}</a>
					{/each}
				</div>
				<br /><br />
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
				{#each paginatedArticles as article (article.id)}
					<div class="article" key={article.id}>
						<div class="latestimg">
							<img src={article.image} alt={article.title} />
						</div>
						<div class="article-content">
							<h3><a href={`/blogs/${article.slug}`}>{article.title}</a></h3>
							<p>{article.excerpt}</p>
							<span>Published: {article.date} {article.duration}</span>
						</div>
					</div>
				{/each}
			</div>

			<div class="pagination">
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button on:click={() => goToPage(currentPage - 1)} disabled={currentPage === 1}
					><img src="paginationleft.svg" alt="left" /></button
				>
				<div>
					{#each Array(totalPages) as _, i}
						<button class:active={currentPage === i + 1} on:click={() => goToPage(i + 1)}>
							{i + 1}
						</button>
					{/each}
				</div>
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button
					class="next"
					on:click={() => goToPage(currentPage + 1)}
					disabled={currentPage === totalPages}><img src="paginationleft.svg" alt="right" /></button
				>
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
<FreeServices />
<ScamTypes />

<style>
	.banner {
		padding: clamp(1rem, 5vw, 3rem) 0 0 0;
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
			border-radius: 2.5rem;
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
		grid-template-columns: 1fr 33%;
		gap: 1.7rem;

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
				padding: 1rem 1.5rem;
				border: 1px solid #e6e6e6;
				outline: none;
				border-radius: 4rem;
				/* box-shadow: 0 0 0 1px #dadada; */
				transition: all 0.3s ease-in-out;
				box-sizing: border-box;
				&::placeholder {
					color: #919191e0;
				}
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
			border: 1px solid #e6e6e6;
			background-color: #f3fbff;
			height: 82%;
			padding: clamp(0.8rem, 3vw, 1.8rem);
			border-radius: 2.5rem;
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
		grid-template-columns: 1fr 33%;
		gap: 1rem;

		margin-block: 2rem;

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
					display: grid;
					border-radius: 2rem;
					/* max-height: 200px; */
					grid-template-columns: 1fr 1fr;
					.latestimg {
						height: 280px;
						overflow: hidden;
						border-radius: 2rem;
						img {
							width: 100%;
							object-fit: cover;
							height: 100%;
						}
					}
				}
			}
		}

		.right_section {
			border: 1px solid #e6e6e6;
			border-radius: 2rem;
			padding: 1.2rem 1rem;
			height: fit-content;
			h4 {
				color: var(--blue-color);
				font-weight: normal;
				font-size: clamp(18px, 2vw, 26px);
				padding-left: 1rem;
				margin-bottom: 1rem;
			}
			.articles {
				.article {
					display: flex;
					border-radius: 1rem;
					width: 100%;
					div {
						width: 50%;
						border-radius: 1rem;
						overflow: hidden;
						img {
							height: 100%;
							width: 100%;
							object-fit: cover;
						}
					}

					.article-content {
						width: 60%;
						padding: 1rem;
						overflow: hidden;
						h3 {
							font-size: 1.1rem;
						}
						small {
							display: -webkit-box;
							-webkit-line-clamp: 3;
							-webkit-box-orient: vertical;
							overflow: hidden;
							line-height: 2;
						}
					}
				}
			}
		}
	}

	.pagination {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-top: 3rem;
		div {
			display: flex;
			gap: 1rem;
			button {
				transition: all 0.5s linear;
				&:hover {
					background-color: #0864e4;
					color: #fff;
				}
			}
		}
		button {
			width: 40px;
			height: 40px;
			border: 1px solid #1111111a;
			background: transparent;
			border-radius: 8px;
			font-size: 1rem;
			&.next {
				transform: scaleX(-1);
			}
		}
	}

	@media only screen and (max-width: 1500px) {
		.banner,
		.featured_articles,
		.latest_articles {
			padding-inline: 1.7rem;
		}
	}

	@media only screen and (max-width: 1100px) {
		.articles {
			grid-template-columns: 1fr !important;
		}
		.banner {
			h4 {
				font-size: var(--font-size-18) !important;
			}
		}
		.chip {
			font-size: var(--font-size-12) !important;
		}
		.articles {
			h3 {
				font-size: var(--font-size-18) !important;
			}
		}
		.filters {
			height: fit-content !important;
			padding: 1rem !important;
		}
	}
	@media only screen and (max-width: 1015px) {
		.featured_articles {
			.articles {
				grid-template-columns: 1fr 1fr !important;
			}
		}
		.latest_articles {
			.left_section {
				.article {
					grid-template-columns: auto auto;
					gap: 1rem;
					.article-content {
						padding-inline: 0 !important;
					}
				}
			}
		}
	}
	@media only screen and (max-width: 800px) {
		.featured_articles,
		.latest_articles {
			grid-template-columns: 1fr;
		}
	}
	@media only screen and (max-width: 700px) {
		.banner {
			div {
				grid-template-columns: auto;
				img {
					width: 70%;
					margin: 0 auto;
					display: block;
				}
			}
		}
	}
	@media only screen and (max-width: 600px) {
		.articles {
			grid-template-columns: 1fr;
			img {
				height: 200px;
				object-fit: cover;
			}
		}
		.articles {
			.article {
				.article-content {
					padding: 0.5rem 0.5rem 1rem;
				}
			}
		}
	}
</style>
