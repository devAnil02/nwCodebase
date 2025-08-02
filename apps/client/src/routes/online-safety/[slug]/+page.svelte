<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import BlogCard from '$lib/components/BlogCard.svelte';
	import { beforeNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { PUBLIC_SERVER_URL } from '$env/static/public';

	// Props from server load function
	const { data } = $props();

	// Client-side state
	let blog = $state(data.blog || {});
	let loading = $state(false);
	let error = $state(null);
	let currentUrl = $state(PUBLIC_SERVER_URL);

	// Fetch only blog content when slug changes
	$effect(() => {
		const slug = $page.params.slug;
		if (slug !== blog?.slug) {
			fetchBlogContent(slug);
		}
	});

	async function fetchBlogContent(slug) {
		loading = true;
		try {
			currentUrl = `${PUBLIC_SERVER_URL}/online-safety/${slug}`;
			const response = await fetch(
				`${PUBLIC_SERVER_URL}/api/blogs?filters[slug][$eq]=${slug}&populate=*`
			);

			if (!response.ok) throw new Error('Failed to fetch blog content');

			const { data } = await response.json();

			if (!data?.length || data[0].slug !== slug) {
				throw error(404, 'Blog post not found');
			}

			blog = {
				...data[0],
				thumbnail: data[0].thumbnail?.url ? `${PUBLIC_SERVER_URL}${data[0].thumbnail.url}` : null
			};
		} catch (err) {
			error = err;
			console.error('Error loading blog content:', err);
		} finally {
			loading = false;
		}
	}

	// Navigation handling
	beforeNavigate(({ from, to }) => {
		if (from?.url.pathname !== to?.url.pathname) {
			loading = true;
		}
	});

	// SEO variables
	let title = $derived(blog ? encodeURIComponent(blog.title) : '');
	let description = $derived(
		blog ? encodeURIComponent(blog.description || 'Check out this article!') : ''
	);
	let url = $derived(encodeURIComponent(currentUrl));

	function scrollToSection(sectionId) {
		const cleanId = sectionId.startsWith('#') ? sectionId.slice(1) : sectionId;
		const section = document.getElementById(cleanId);

		if (!section) {
			console.error(`Section with ID "${cleanId}" not found`);
			return;
		}
		// 1. Get the section element
		if (!section) {
			console.error(`Section with ID "${sectionId}" not found`);
			return;
		}

		// 2. Find the nearest scrollable parent (or use document.documentElement)
		let scrollContainer = document.querySelector('.scroll-container');
		if (!scrollContainer) {
			scrollContainer = document.documentElement; // Fallback to entire page
		}

		// 3. Calculate position with header offset
		const header = document.querySelector('.left-content h1');
		const headerHeight = header ? header.offsetHeight : 0;
		const sectionTop = section.getBoundingClientRect().top;
		const containerTop = scrollContainer.getBoundingClientRect().top;

		// 4. Calculate final scroll position
		const offsetPosition = sectionTop - containerTop - headerHeight + scrollContainer.scrollTop;

		// 5. Scroll smoothly
		scrollContainer.scrollTo({
			top: offsetPosition,
			behavior: 'smooth'
		});

		// For debugging:
		console.log('Scrolling to:', {
			sectionId,
			sectionTop,
			containerTop,
			headerHeight,
			offsetPosition,
			scrollContainer
		});
	}
	function scrollTo(node, { sectionId }) {
		const handleClick = () => {
			// scroll logic here
		};

		node.addEventListener('click', handleClick);

		return {
			destroy() {
				node.removeEventListener('click', handleClick);
			}
		};
	}
</script>

{#if loading && !blog}
	<div class="loading-indicator">Loading...</div>
{:else if error}
	<div class="error-message">Error loading content: {error.message}</div>
{:else if blog}
	<Wrapper>
		<article key={blog.slug}>
			<div class="scroll-container no-scrollbar">
				<div class="top-content">
					<div class="left-content">
						<h1>{blog.title}:</h1>
						{#if blog.sub_title}
							<h4>{blog.sub_title}</h4>
						{/if}
						<p>{blog.description}</p>

						<!-- tags -->
						<div class="chips">
							{#if blog.tags?.length}
								<span class="chip chip-black">Tags</span>
							{/if}

							{#each blog.tags as tag}
								<a href={'/online-safety/tag/' + tag.slug} class="chip">{tag.name}</a>
							{/each}
						</div>
						<div class="chips">
							{#if blog.categories?.length}
								<span class="chip chip-black">Categories</span>
							{/if}

							{#each blog.categories as tag}
								<a href={'/online-safety/category/' + tag.slug} class="chip">{tag.name}</a>
							{/each}
						</div>

						<div class="share">
							<img src="/Share.svg" alt="share" /> Share:
							<span>
								<a
									href={`https://www.instagram.com/share?url=${url}`}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img src="/instagram.svg" alt="insta" />
								</a>
								<a
									href={`https://twitter.com/intent/tweet?text=${title}&url=${url}`}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img src="/twitter1.svg" alt="twitter" />
								</a>
								<a
									href={`https://api.whatsapp.com/send?text=${title} ${currentUrl}`}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img src="/whatsapp.svg" alt="whatsapp" />
								</a>
								<a
									href={`https://t.me/share/url?url=${url}&text=${title}`}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img src="/telegram.svg" alt="telegram" />
								</a>
								<a
									href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img src="/linkdin.svg" alt="linkedin" />
								</a>
							</span>
						</div>

						<div class="article-img">
							<img src={blog.thumbnail} alt={data.page.title} width="100%" />
						</div>

						<div contenteditable="false" class="inner">
							{@html blog.content}
						</div>
					</div>
					{#if blog.table_content.length}
						<div class="sidebar">
							<h2>In this Article</h2>
							<ul>
								{#each blog.table_content as content}
									<!-- <li><a href={content.sectionId}>{content.label}</a></li> -->
									<li>
										<button onclick={() => scrollToSection(content.sectionId)}>
											{content.label}
										</button>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
				</div>
			</div>

			<section class="featured_articles">
				<h2>Featured Articles</h2>
				<div class="articles">
					{#each data.featuredBlogs as article}
						<div>
							<BlogCard {article} />
						</div>
					{/each}
				</div>
			</section>
		</article>
	</Wrapper>
{/if}

{#if data.scam_types.length > 0}
	<FreeServices scamTypes={data.scam_types} />
{/if}

<ScamTypes />

<style>
	.scroll-container {
		height: 100vh;
		overflow-y: auto;
		position: relative;
	}

	.top-content {
		display: grid;
		grid-template-columns: 1fr 30%;
		gap: 0 4rem;
		padding: clamp(3rem, 5vw, 2rem) 0;
		border-bottom: 1px solid #b3b3b3;
		align-items: start;
		/* border: 4px solid black !important; */
	}

	.left-content {
		background: white;
		z-index: 50;
	}
	.left-content h1 {
		position: sticky;
		background: white;
		z-index: 10;
	}
	/* .left-content h1,
	.left-content h4 {
		position: sticky;
		background: white;
		z-index: 10;
	} */

	.left-content h1 {
		top: 0;
		font-size: clamp(1.8rem, 4vw, 2.25rem);
		color: var(--blue-color);
		z-index: 10;
	}

	.left-content h4 {
		top: 2.7rem;
		/* top: 6rem; */
		font-size: clamp(1.3rem, 3vw, 1.625rem);
		font-weight: 500;
		padding-block: 0.5rem;
		z-index: 10;
	}

	.left-content p {
		font-size: clamp(0.9rem, 2vw, 1rem);
		font-weight: 350;
		padding-block: 0.5rem;
		width: clamp(88%, 2vw, 100%);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 1rem;
	}

	.chip {
		background-color: var(--white-color);
		padding: 0.6rem 0.8rem;
		border-radius: 4rem;
		border: 1px solid var(--blue-color);
		color: var(--blue-color);
		font-size: clamp(0.75rem, 2vw, 0.875rem);
		font-weight: 500;
		transition: all 0.3s ease-in-out;
		box-sizing: border-box;
	}
	.chip-black {
		background-color: var(--black-color);
		color: var(--white-color);
		border-color: black;
	}

	.share {
		font-size: clamp(0.9rem, 2vw, 1rem);
		display: flex;
		align-items: center;
		padding-top: 1rem;
		gap: 5px;
		flex-wrap: wrap;
	}

	.share a {
		padding-inline: 0.03rem;
	}

	.article-img {
		margin-block: 1rem;
		border-radius: 1rem;
		overflow: hidden;
		object-fit: cover;
		aspect-ratio: 16/9;
		z-index: 40;
	}

	.inner {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		z-index: 100;
	}

	.sidebar {
		position: sticky;
		top: 1rem;
		max-height: calc(100vh - 2rem);
		overflow-y: auto;
		border: 1px solid var(--border-color);
		padding-top: 2rem;
		padding-left: 2.5rem;
		border-radius: 1.5rem;
		/* background-color: var(--blue-color1); */
		/* background: #DFF3FF 30%; */
		background: #dff3ff4d;
		/* opacity: 80%; */
		font-family: var(--font-name);
		z-index: 10;
	}

	.sidebar h2 {
		/* font-size: clamp(1.1rem, 2.5vw, 1.5rem); */
		font-size: var(--font-size-28);
		font-weight: 500;
		color: var(--blue-color);
		line-height: var(--font-size-45);
		z-index: 100;
	}

	.sidebar ul {
		padding: 1rem;
		z-index: 100;
	}

	.sidebar li {
		font-weight: 600;
		margin-bottom: 0.85rem;
		font-size: clamp(0.9rem, 2vw, 1rem);
		cursor: pointer;
		color: var(--light-gray1);
		font-weight: 500;
		font-size: var(--font-size-16);
		line-height: var(--font-size-25);
		button{
			color: var(--light-gray1);
			font-weight: 500;
			font-size: var(--font-size-16);
			line-height: var(--font-size-25);
			outline: none;
			cursor: pointer;
			background-color: transparent;
			border: none;
		}
	}

	.sidebar ul li:hover {
		color: var(--blue-color);
	}

	.sidebar li:hover::before {
		content: '';
		position: absolute;
		margin-top: 4px;
		left: 2rem;
		width: 1rem;
		height: 1rem;
		background: url('/rightv.png') no-repeat center;
		background-size: contain;
	}

	.featured_articles {
		padding: 1rem 0 2rem;
	}

	.featured_articles h2 {
		color: var(--blue-color);
		font-size: clamp(1.5rem, 3vw, 2rem);
	}

	.articles {
		margin-block: 1rem;
		display: grid;
		/* flex-wrap: wrap; */
		grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
		/* grid-template-columns: repeat(4, 1fr); */
		gap: 1rem;
	}

	@media only screen and (max-width: 1500px) {
		article {
			padding-inline: 1rem;
		}
	}

	@media only screen and (max-width: 991px) {
		.top-content {
			grid-template-columns: 1fr;
			/* padding: clamp(3rem, 5vw, 2rem) ; */
			padding: 0rem;
		}
		.sidebar {
			order: -1;
			margin-bottom: 2rem;
			top: 0rem;
		}
		.sidebar ul {
			padding: 0.25rem;
			z-index: 100;
		}
		.left-content h4 {
			/* top: 2.7rem; */
			top: 4rem;
			font-size: clamp(1.3rem, 3vw, 1.625rem);
			font-weight: 500;
			padding-block: 0.5rem;
			z-index: 10;
		}
		.featured_articles {
			padding: 1rem 0 0.5rem;
		}
	}

	@media only screen and (max-width: 600px) {
		.chips {
			gap: 0.3rem;
		}
		.chip {
			padding: 0.4rem 0.6rem;
		}
	}
</style>
