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

	<section class="posts">
		<div class="post-listing">
			<h2>Featured Articles</h2>
			<div class="grid-container">
				{#each articles.slice(0, 2) as article}
					<div class="article-card" key={article.id}>
						<img src={article.image} alt={article.title} width="100%" />
						<div class="article-content">
							<h3><a href="">{article.title}</a></h3>
							<p>{article.excerpt}</p>
							<span>Published: {article.date} {article.duration} </span>
						</div>
					</div>
				{/each}
			</div>

			<h2>Latest Articles</h2>
			<div class="listing">
				{#each articles as article (article.id)}
					<div class="article-card" key={article.id}>
						<img src={article.image} alt={article.title} width="100%" />
						<div class="article-content">
							<h3><a href="">{article.title}</a></h3>
							<p>{article.excerpt}</p>
							<span>Published: {article.date} {article.duration} </span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- sidebar -->
		<div class="sidebar"></div>
	</section>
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
	.post-listing {
		width: 72%;
	}
	.posts {
		padding-top: 3rem;
		h2 {
			color: var(--blue-color);
			font-weight: normal;
			margin-bottom: 1.5rem;
		}
		.grid-container {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			gap: 1.6rem;
			padding-bottom: 2rem;
		}
		.article-card {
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
		.listing {
			.article-card {
				display: grid;
				grid-template-columns: repeat(2, 1fr);
				margin-bottom: 1.5rem;
				overflow: hidden;
				img {
					width: clamp(300px, 50vw, 448px);
					height: clamp(150px, 25vw, 223px);
					object-fit: cover;
					border-radius: 4rem;
				}
				.article-content{
					padding-inline: 0;
				}
			}
		}
	}
</style>
