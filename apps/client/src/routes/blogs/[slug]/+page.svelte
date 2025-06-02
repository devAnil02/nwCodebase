<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import '$lib/styles/home.css';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import BlogCard from '$lib/components/BlogCard.svelte';
	export let data;
	const { page, blog, featuredBlogs } = data;
</script>

<Wrapper>
	<article>
		<div class="top-content">
			<div class="left-content">
				<h1>{blog.title}:</h1>
				<h4>{blog.sub_title}</h4>
				<p>
					{blog.description}
				</p>
				<!-- tags -->
				<div class="chips">
					{#each blog.tags as tag}
						<a href={'/tags/' + tag.slug} class="chip">{tag.name}</a>
					{/each}
				</div>
				<div class="share">
					<img src="/Share.svg" alt="share" /> Share:
					<span>
						<a href="/" target="_blank"> <img src="/instagram.svg" alt="insta" /></a>
						<a href="/" target="_blank"> <img src="/twitter.svg" alt="twitter" /></a>
						<a href="/" target="_blank"> <img src="/whatsapp.svg" alt="whatsapp" /></a>
						<a href="/" target="_blank"> <img src="/telegram.svg" alt="telegram" /></a>
						<a href="/" target="_blank"> <img src="/linkdin.svg" alt="linkdin" /></a>
					</span>
				</div>
				<div class="article-img">
					<img src={blog.thumbnail} alt={page.title} width="100%" />
				</div>
				<div contenteditable="false" class="inner">
					{@html blog.content}
				</div>
			</div>
			<div class="sidebar">
				<h5>In this article</h5>
				<ul>
					<li><a href="#1">Romance Scam</a></li>
					<li><a href="#2">Red Flags</a></li>
					<li><a href="#3">Emotional Side</a></li>
					<li><a href="#4"> Protect Yourself</a></li>
				</ul>
			</div>
		</div>

		<section class="featured_articles">
			<h2>Featured Articles</h2>
			<div class="articles">
				{#each featuredBlogs as article}
					<BlogCard {article} />
				{/each}
			</div>
		</section>
	</article>
</Wrapper>

<FreeServices />
<ScamTypes  />

<style>
	.top-content {
		border-bottom: 1px solid #b3b3b3;
		display: grid;
		grid-template-columns: 1fr 30%;
		gap: 0 4rem;
		padding: clamp(3rem, 5vw, 2rem) 0;
		h1 {
			font-size: clamp(1.8rem, 4vw, 2.25rem); /* Adjusted from var(--font-size-36) */
			color: var(--blue-color);
		}
		h4 {
			font-size: clamp(1.3rem, 3vw, 1.625rem); /* Adjusted from var(--font-size-26) */
			font-weight: 500;
		}
		.left-content {
			h4 {
				padding-block: 0.5rem;
			}
			p {
				font-weight: 350;
				padding-block: 0.5rem;
			}
		}
		p {
			font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
			width: clamp(88%, 2vw, 100%);
		}
		.chips {
			display: flex;
			flex-wrap: wrap;
			gap: 0.5rem;
			margin-top: 1rem;

			.chip {
				background-color: var(--white-color);
				padding: 0.6rem 0.8rem; /* Slightly reduced */
				border-radius: 4rem;
				border: 1px solid var(--blue-color);
				color: var(--blue-color);
				font-size: clamp(0.75rem, 2vw, 0.875rem); /* Adjusted from var(--font-size-14) */
				font-weight: 500;
				transition: all 0.3s ease-in-out;
				box-sizing: border-box;
			}
		}
		.share {
			font-size: clamp(0.9rem, 2vw, 1rem); /* Adjusted from var(--font-size-16) */
			display: flex;
			align-items: center;
			padding-top: 1rem;
			gap: 5px;
			a {
				padding-inline: 0.03rem;
			}
		}
		.article-img {
			margin-block: 1rem;
			border-radius: 1rem;
			overflow: hidden;
			object-fit: cover;
			aspect-ratio: 16/9;
		}
		.inner {
			display: flex;
			flex-direction: column;
			gap: 1rem;
		}
	}

	.featured_articles {
		padding: 1rem 0 2rem;
		h2 {
			color: var(--blue-color);
			font-size: clamp(1.5rem, 3vw, 2rem); /* Added responsive sizing */
		}
	}
	.sidebar {
		border: 1px solid var(--border-color);
		padding: 1rem;
		border-radius: 0.5rem;
		height: fit-content;
		h5 {
			font-size: clamp(1.1rem, 2.5vw, 1.5rem); /* Adjusted from var(--font-size-24) */
			font-weight: 400;
		}
		ul {
			padding: 1rem;
			li {
				font-weight: 600;
				margin-bottom: 0.5rem;
				font-size: clamp(0.9rem, 2vw, 1rem); /* Added responsive sizing */
				&:hover {
					color: var(--blue-color);
					list-style: disc;
				}
			}
		}
	}
	.articles {
		margin-block: 1rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
		gap: 1rem;
	}

	/* Responsive adjustments */
	@media only screen and (max-width: 1500px) {
		article {
			padding-inline: 1rem;
		}
	}
	@media only screen and (max-width: 991px) {
		.top-content {
			grid-template-columns: 1fr;
			gap: 2rem;
		}
		.sidebar {
			order: -1; /* Move sidebar above content on mobile */
			margin-bottom: 2rem;
		}
	}
	@media only screen and (max-width: 600px) {
		.chips {
			gap: 0.3rem;
			.chip {
				padding: 0.4rem 0.6rem;
			}
		}
		.share {
			flex-wrap: wrap;
			gap: 0.5rem;
		}
	}
</style>
