<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import GrowingThreat from '$lib/components/GrowingThreat.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import { formatDate, sliceText } from '../../utils/index.js';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { PUBLIC_SERVER_URL } from '$env/static/public';
	import Spinner from '$lib/components/ui/Spinner.svelte';

	// State management
	let currentPage = $state(1);
	const perPage = 10;

	let pageData = $state(null);
	let featuredBlogs = $state([]);
	let blogs = $state([]);
	let categories = $state([]);
	let tags = $state([]);
	let scam_types = $state([]);
	let growth = $state(null);
	let loading = $state(false);
	let error = $state(null);

	let searchQuery = $state('');
	let selectedCategory = $state('');
	let selectedTag = $state('');
	let filteredBlogs = $state([]);

	// Derived properties
	let totalPages = $derived(Math.ceil(filteredBlogs.length / perPage));
	let paginatedArticles = $derived(
		filteredBlogs.slice((currentPage - 1) * perPage, currentPage * perPage)
	);
	searchQuery = $page.url.searchParams.get('q') || '';
	selectedCategory = $page.url.searchParams.get('category') || '';
	selectedTag = $page.url.searchParams.get('tag') || '';

	const isMobileViewport = () => {
		return window.innerWidth <= 768;
	};

	const scrollToLatestArticlesMobile = (
		targetId = 'latest-articles',
		delayMs = 400, // Reduced initial delay
		maxAttempts = 2,
		attempt = 1
	) => {
		if (!isMobileViewport()) return;

		setTimeout(() => {
			// Check if we have data to scroll to
			// if (paginatedArticles.length === 0) {
			// 	console.log('No articles to scroll to');
			// 	return;
			// }

			const section = document.getElementById(targetId);
			if (!section) {
				console.error(`Section "${targetId}" not found`);
				return;
			}

			// Get relevant DOM elements
			const scrollContainer = document.scrollingElement || document.documentElement;
			const header = document.querySelector('header');
			const footer = document.querySelector('footer');

			// Calculate positions
			const headerHeight = header?.offsetHeight || 0;
			const footerHeight = footer?.offsetHeight || 0;
			const viewportHeight = window.innerHeight;
			const sectionRect = section.getBoundingClientRect();

			// Calculate safe scroll position
			const scrollPosition = Math.min(
				sectionRect.top + window.scrollY - headerHeight - 20, // 20px buffer
				document.body.scrollHeight - viewportHeight - footerHeight
			);

			// Validate scroll position isn't beyond document bounds
			if (scrollPosition < 0 || scrollPosition > document.body.scrollHeight - viewportHeight) {
				return;
			}

			// Perform scroll
			window.scrollTo({
				top: scrollPosition,
				behavior: 'smooth'
			});

			// Verify scroll after completion
			setTimeout(() => {
				const currentPos = window.scrollY;
				const positionDiff = Math.abs(currentPos - scrollPosition);

				if (positionDiff > 50 && attempt < maxAttempts) {
					scrollToLatestArticlesMobile(targetId, delayMs, maxAttempts, attempt + 1);
				}
			}, 500);
		}, delayMs);
	};

	// Initialize with URL params
	$effect(() => {
		loadData();
		// console.log('testing')
	});

	// Initialize growth data from server
	$effect(() => {
		growth = $page.data.growth;
	});

	// Apply all filters
	function applyFilters() {
		setTimeout(() => {
			const newFiltered = blogs.filter((blog) => {
				const matchesSearch =
					!searchQuery ||
					blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
					blog.description.toLowerCase().includes(searchQuery.toLowerCase());

				const matchesCategory =
					!selectedCategory || blog.categories.some((cat) => cat.slug === selectedCategory);

				const matchesTag = !selectedTag || blog.tags.some((tag) => tag.slug === selectedTag);

				return matchesSearch && matchesCategory && matchesTag;
			});

			filteredBlogs = newFiltered;

			currentPage = 1;
		}, 0); // push filtering to next event loop
	}

	async function loadData() {
		loading = true;
		try {
			// Build query parameters
			let queryParams = [
				'fields[0]=title',
				'fields[1]=slug',
				'fields[2]=description',
				'fields[3]=publishedAt',
				'fields[4]=featured',
				'populate[thumbnail][fields][0]=url',
				'populate[categories][fields][0]=slug',
				'populate[categories][fields][1]=name',
				'populate[tags][fields][0]=slug',
				'populate[tags][fields][1]=name'
			];

			// Category filter
			if (selectedCategory) {
				queryParams.push(`filters[categories][slug][$eq]=${encodeURIComponent(selectedCategory)}`);
			}

			// Tag filter
			if (selectedTag) {
				queryParams.push(`filters[tags][slug][$eq]=${encodeURIComponent(selectedTag)}`);
			}

			const blogsEndpoint = `blogs?${queryParams.join('&')}`;

			// Fetch all data in parallel
			const [pageRes, blogsRes, featuredRes, categoriesRes, tagsRes, scamTypes] = await Promise.all(
				[
					fetch(`${PUBLIC_SERVER_URL}/api/blogs-page?populate[banner_image][populate]=*`),
					fetch(`${PUBLIC_SERVER_URL}/api/${blogsEndpoint}`),
					fetch(
						`${PUBLIC_SERVER_URL}/api/blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0`
					),
					fetch(`${PUBLIC_SERVER_URL}/api/categories?populate=*`),
					fetch(`${PUBLIC_SERVER_URL}/api/tags?populate=*`),
					fetch(`${PUBLIC_SERVER_URL}/api/global-setting?populate[scam_types]populate=*`)
				]
			);

			if (
				!pageRes.ok ||
				!blogsRes.ok ||
				!featuredRes.ok ||
				!categoriesRes.ok ||
				!tagsRes.ok ||
				!scamTypes.ok
			) {
				throw new Error('Failed to fetch data');
			}

			const [pageJson, blogsJson, featuredJson, categoriesJson, tagsJson, scamTypesJson] =
				await Promise.all([
					pageRes.json(),
					blogsRes.json(),
					featuredRes.json(),
					categoriesRes.json(),
					tagsRes.json(),
					scamTypes.json()
				]);

			// Process data
			pageData = {
				...pageJson.data,
				banner_image: pageJson.data.banner_image?.url
					? `${PUBLIC_SERVER_URL}${pageJson.data.banner_image.url}`
					: null
			};

			blogs =
				blogsJson.data?.map((blog) => ({
					...blog,
					thumbnail: blog.thumbnail?.url ? `${PUBLIC_SERVER_URL}${blog.thumbnail.url}` : null
				})) || [];

			featuredBlogs =
				featuredJson.data?.map((blog) => ({
					...blog,
					thumbnail: blog.thumbnail?.url ? `${PUBLIC_SERVER_URL}${blog.thumbnail.url}` : null
				})) || [];
			categories = categoriesJson.data || [];
			tags = tagsJson.data || [];
			scam_types = scamTypesJson.data.scam_types || [];
			// Apply filters after loading data
			applyFilters();
		} catch (err) {
			error = err;
			console.error('Error loading data:', err);
		} finally {
			loading = false;
		}
	}

	function goToPage(page) {
		if (page >= 1 && page <= totalPages) {
			currentPage = page;
		}
	}

	async function handleSearch() {
		applyFilters();
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			keepFocus: true,
			noScroll: true
		});
		scrollToLatestArticlesMobile();
	}

	async function filterByCategory(categorySlug) {
		selectedCategory = categorySlug === selectedCategory ? '' : categorySlug;
		applyFilters();
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);
		loading;
		await goto(`/online-safety?${params.toString()}`, {
			keepFocus: true,
			noScroll: true
		});
		scrollToLatestArticlesMobile();
	}

	async function filterByTag(tagSlug) {
		selectedTag = tagSlug === selectedTag ? '' : tagSlug;
		applyFilters();
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			keepFocus: true,
			noScroll: true
		});
		scrollToLatestArticlesMobile();
	}

	async function clearFilters() {
		searchQuery = '';
		selectedCategory = '';
		selectedTag = '';
		applyFilters();
		await goto('/online-safety', {
			replaceState: true,
			noScroll: true
		});
		scrollToLatestArticlesMobile();
	}
</script>

{#if pageData}
	<Wrapper>
		<section class="banner" role="banner">
			<div>
				<span>
					<h1>{pageData.heading}</h1>
					<h4>{pageData.sub_heading}</h4>
					<p>
						{pageData.description}
					</p>
				</span>
				<img src={pageData.banner_image} alt="blog banner" width="100%" class="b_img" />
			</div>
		</section>
		<!-- featured articles -->
		<div class="main-container">
			<section class="featured_articles">
				<section class="left_section">
					<h2>Latest Articles</h2>
					{#if loading}
						<!-- Show spinner during initial load or filter changes -->
						<div class="blog-loader">
							<Spinner />
						</div>
					{:else if paginatedArticles.length > 0}
						<!-- Show articles only when filtering produced results -->
						<div class="articles">
							{#each paginatedArticles as article (article.id)}
								<a href={`/online-safety/${article.slug}`} class="article" key={article.id}>
									<div class="latestimg">
										<img src={article.thumbnail} alt={article.title} />
									</div>
									<div class="article-content">
										<h3>{article.title}</h3>
										<p>{sliceText(article.description, 80)}</p>
										<span>Published: {formatDate(article.publishedAt)}</span>
									</div>
								</a>
							{/each}
						</div>

						<!-- Pagination -->
						{#if totalPages > 1}
							<div class="pagination">
								<button
									onclick={() => goToPage(currentPage - 1)}
									disabled={currentPage === 1}
									aria-label="Previous page"
								>
									<img src="/paginationleft.svg" alt="Previous" />
								</button>
								<div class="page-numbers">
									{#each Array(totalPages) as _, i}
										<button
											class:active={currentPage === i + 1}
											onclick={() => goToPage(i + 1)}
											aria-label={`Go to page ${i + 1}`}
											aria-current={currentPage === i + 1 ? 'page' : undefined}
										>
											{i + 1}
										</button>
									{/each}
								</div>
								<button
									class="next"
									onclick={() => goToPage(currentPage + 1)}
									disabled={currentPage === totalPages}
									aria-label="Next page"
								>
									<img src="/paginationleft.svg" alt="Next" />
								</button>
							</div>
						{/if}
					{:else if !loading && paginatedArticles.length === 0}
						<!-- Only show "no results" when loading is done AND no matches -->
						<div class="no-results">
							<p>
								No articles found related to
								<span class="not-found">
									{#if selectedCategory && selectedTag && searchQuery}
										"{selectedCategory}", "{selectedTag}", and "{searchQuery}"
									{:else if selectedCategory && selectedTag}
										"{selectedCategory}" and "{selectedTag}"
									{:else if selectedCategory && searchQuery}
										"{selectedCategory}" and "{searchQuery}"
									{:else if selectedTag && searchQuery}
										"{selectedCategory}" and "{searchQuery}"
									{:else if selectedCategory}
										"{selectedCategory}"
									{:else if selectedTag}
										"{selectedTag}"
									{:else if searchQuery}
										"{searchQuery}"
									{:else}
										"your criteria"
									{/if}
								</span>
							</p>
							{#if selectedCategory || selectedTag || searchQuery}
								<button onclick={clearFilters} class="clear-filters">Clear all filters</button>
							{/if}
						</div>
					{/if}
					<!-- {#if !loading && paginatedArticles.length}
						
					<div class="articles">
						{#each paginatedArticles as article (article.id)}
							<div class="article" key={article.id}>
								<div class="latestimg">
									<img src={article.thumbnail} alt={article.title} />
								</div>
								<div class="article-content">
									<h3><a href={`/online-safety/${article.slug}`}>{article.title}</a></h3>
									<p>{sliceText(article.description, 80)}</p>
									<span>Published: {formatDate(article.publishedAt)} </span>
								</div>
							</div>
						{/each}
					</div>
					
				{/if} -->

					<!-- Pagination -->
					<!-- {#if totalPages > 1 && !loading}
						<div class="pagination">
							<button
								onclick={() => goToPage(currentPage - 1)}
								disabled={currentPage === 1}
								aria-label="Previous page"
							>
								<img src="/paginationleft.svg" alt="Previous" />
							</button>
							<div class="page-numbers">
								{#each Array(totalPages) as _, i}
									<button
										class:active={currentPage === i + 1}
										onclick={() => goToPage(i + 1)}
										aria-label={`Go to page ${i + 1}`}
										aria-current={currentPage === i + 1 ? 'page' : undefined}
									>
										{i + 1}
									</button>
								{/each}
							</div>
							<button
								class="next"
								onclick={() => goToPage(currentPage + 1)}
								disabled={currentPage === totalPages}
								aria-label="Next page"
							>
								<img src="/paginationleft.svg" alt="Next" />
							</button>
						</div>
					{:else if loading && !totalPages}
						<div class="blog-loader">
							<Spinner />
						</div>
					{:else if !loading && !totalPages}
						<div>
							<p>
								No articles found related to
								<span class="not-found">
									{#if selectedCategory && selectedTag}
										"{selectedCategory}" and "{selectedTag}"
									{:else if selectedCategory}
										"{selectedCategory}"
									{:else if selectedTag}
										"{selectedTag}"
									{:else}
										"{searchQuery}"
									{/if}
								</span>
							</p>
						</div>
					{/if} -->
				</section>
				<div class="featured">
					<h2>Featured Articles</h2>
					<div class="articles">
						{#each featuredBlogs as article (article.id)}
							<a href={`/online-safety/${article.slug}`} class="article" key={article.id}>
								<div class="img_container">
									<img
										src={article.thumbnail}
										alt={article.title}
										width="100%"
										class="featured_img"
									/>
								</div>
								<div class="article-content">
									<h3>{article.title}</h3>
									<p>{sliceText(article.description)}</p>
									<span>Published: {formatDate(article.publishedAt)} </span>
								</div>
							</a>
						{/each}
					</div>
				</div>
			</section>

			<div class="latest_articles">
				<div class="sidebar">
					<section class="search-bar">
						<input
							type="text"
							placeholder="Search Blog"
							bind:value={searchQuery}
							onkeydown={(e) => e.key === 'Enter' && handleSearch()}
						/>
						<button class="dfc search-btn" onclick={handleSearch}>
							<img src="/images/search.svg" alt="Search Icon" />
						</button>
					</section>

					<section class="filters">
						<h4>Categories</h4>
						<div class="chips">
							{#each categories as category}
								<button
									class="chip"
									class:active={selectedCategory === category.slug}
									onclick={() => filterByCategory(category.slug)}
								>
									{category.name}
								</button>
							{/each}
						</div>
						<br /><br />
						<h4>Tags</h4>
						<div class="chips">
							{#each tags as tag}
								<button
									class="chip"
									class:active={selectedTag === tag.slug}
									onclick={() => filterByTag(tag.slug)}
								>
									{tag.name}
								</button>
							{/each}
						</div>
						{#if selectedCategory || selectedTag || searchQuery}
							<button onclick={clearFilters} class="clear-filters"> Clear all filters </button>
						{/if}
					</section>
				</div>
				<span id="latest-articles"> </span>
				{#if blogs.length}
					<section class="right_section">
						<h4>Popular Blogs</h4>
						<div class="articles">
                {#each blogs as article (article.id)}
                    <a href={`/online-safety/${article.slug}`} class="article" key={article.id}>
                        <div>
                            <img src={article.thumbnail} alt={article.title} />
                        </div>
                        <div class="article-content">
                            <h3>{article.title}</h3>
                            <small>{article.description}</small>
                        </div>
                    </a>
                {/each}
						</div>
					</section>
				{/if}
			</div>
		</div>
	</Wrapper>
{:else}
	<Wrapper className="loader-container">
		<Spinner />
	</Wrapper>
{/if}
{#if growth}
	<GrowingThreat data={growth} />
{/if}
<ScamTypes />

<style>
	.not-found {
		font-weight: 500;
		font-size: 1.3rem;
		color: var(--blue-color);
	}
	:global(.loader-container) {
		min-height: 70vh;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	:global(.blog-loader) {
		min-height: 200px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.banner {
		padding: clamp(1rem, 5vw, 3rem) 0 0 0;
		div {
			display: grid;
			grid-template-columns: repeat(2, 1fr);
			align-items: center;
			gap: 3rem;
			h1 {
				color: var(--blue-color);
				font-weight: 500;
			}
			h4 {
				font-size: var(--font-size-24);
				font-weight: normal;
				margin-block: 0.5rem;
			}
			.b_img {
				width: 571px;
				height: 369px;
				margin-left: 3rem;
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
			&:hover h3 {
				color: var(--blue-color);
			}
		}
	}
	.main-container {
		display: grid;
		gap: 1rem;
		grid-template-columns: 1fr 33%;
		padding-top: 2rem;
	}
	.featured_articles {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		width: 100%;
		.featured {
			.article {
				max-width: 450px;
				min-height: 38.5rem;
				.article-content {
					min-height: 15.3125rem;
					height: 100%;
				}
			}
		}
		h2 {
			color: var(--blue-color);
			font-weight: 500;
			font-size: var(--font-size-40);
			margin-bottom: 1.5rem;
		}
		.left_section {
			width: 100%;
			h2 {
				color: var(--blue-color);
				font-weight: 500;
				font-size: var(--font-size-40);
				margin-bottom: 1rem;
			}
			.articles {
				grid-template-columns: 1fr;
				width: 100%;
				overflow: hidden;
				.article {
					display: grid;
					width: 100%;
					border-radius: 2rem;
					grid-template-columns: 1fr 1fr;
					.latestimg {
						height: 280px;
						overflow: hidden;
						border-radius: 2rem;
						position: relative;

						img {
							width: 100%;
							object-fit: cover;
							height: 100%;
						}
					}
				}
			}
		}
	}

	.featured_img {
		height: 100%;
		width: 100%;
		object-fit: cover;
		object-position: center;
		display: block;
	}
	.img_container {
		max-height: 25.1875rem;
		height: 100% !important;
		max-width: 28rem;
		width: 100% !important;
		border-radius: 2.5rem;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.sidebar {
		.search-bar {
			margin-bottom: 1rem;
			position: relative;

			input {
				background-color: #f9f9f9;
				width: 100%;
				font-size: var(--font-size-16);
				padding: 1rem 1.5rem;
				border: 1px solid #e6e6e6;
				outline: none;
				border-radius: 4rem;
				transition: all 0.3s ease-in-out;
				box-sizing: border-box;
				&::placeholder {
					color: #919191e0;
				}
			}

			button {
				cursor: pointer;
				outline: none;
				background-color: transparent;
				border: none;
				position: absolute;
				right: 1rem;
				top: 50%;
				transform: translateY(-50%);
				img {
					width: 24px;
					height: 24px;
				}
			}
		}

		.filters {
			border: 1px solid #e6e6e6;
			background-color: rgba(243, 251, 255, 0.5);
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
					cursor: pointer;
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

					&.active {
						background-color: var(--blue-color);
						color: white;
					}
				}
			}
		}
	}

	.clear-filters {
		margin-top: 1rem;
		padding: 0.5rem 1rem;
		background-color: #f9f9f9;
		border: 1px solid #e6e6e6;
		border-radius: 4rem;
		color: var(--blue-color);
		cursor: pointer;
		transition: all 0.3s ease;
		font-size: var(--font-size-14);

		&:hover {
			background-color: #e6e6e6;
		}
	}

	.latest_articles {
		display: flex;
		flex-direction: column;
		gap: 2rem;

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

				&.active {
					background-color: var(--blue-color);
					color: #fff;
					font-weight: bold;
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
			cursor: pointer;
			&:disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
			&.next {
				transform: scaleX(-1);
			}
		}
	}

	@media only screen and (max-width: 1500px) {
		.main-container {
			gap: 0 !important;
		}
		.banner,
		.featured_articles,
		.latest_articles {
			padding-inline: 1.7rem;
		}
		.img_container {
			height: 21.1875rem;
			width: 27rem;
			border-radius: 2.5rem;
			overflow: hidden;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
	@media only screen and (max-width: 1300px) {
		.img_container {
			max-height: 22.1875rem;
			height: 100% !important;
			max-width: 25rem;
			width: 100% !important;
			border-radius: 2.5rem;
			overflow: hidden;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
	@media only screen and (max-width: 1100px) {
		.main-container {
			display: flex;
			flex-direction: column-reverse;
		}
		.featured_articles {
			margin-top: 2rem;
			grid-template-columns: 1fr;
			.left_section {
				.articles {
					grid-template-columns: 1fr !important;
					.article {
						.latestimg {
							height: auto;
						}
					}
				}
			}
		}
		.latest_articles {
			display: flex;
			padding-inline: 1.7rem !important;
			.right_section {
				h4 {
					font-size: 2rem !important;
				}
				.articles {
					grid-template-columns: 1fr !important;
				}
			}
		}
		.articles {
			grid-template-columns: 1fr 1fr !important;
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
		.img_container {
			max-height: 25.1875rem;
			height: 100% !important;
			max-width: 28rem;
			width: 100% !important;
			border-radius: 2.5rem;
			overflow: hidden;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
	@media only screen and (max-width: 1015px) {
		.featured_articles {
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
		.b_img {
			width: 350px !important;
			height: 250px !important;
			margin-left: 3rem;
		}
	}
	@media only screen and (max-width: 720px) {
		.featured_articles {
			padding-top: 1rem;
			.articles {
				grid-template-columns: 1fr !important;
				.article {
					max-width: 100%;
					min-height: fit-content !important;
					display: flex;
					border-radius: 1rem;
					.featured_img {
						transform: scale(0.9);
						transform-origin: center center;
					}
					.img_container {
						max-height: 25.1875rem;
						height: 100% !important;
						max-width: 28rem;
						width: 100% !important;
						border-radius: 2.5rem;
						overflow: hidden;
						display: flex;
						align-items: center;
						justify-content: center;
					}
					.article-content {
						min-height: 5rem;
						/* height: 100%; */
						p {
							margin-block: 0.5rem;
						}
					}
				}
			}
			.left_section {
				.articles {
					.article {
						border-radius: 1rem !important;
						.latestimg {
							border-radius: 1rem 0rem 0rem 1rem !important;
						}
					}
				}
			}
		}
		.sidebar {
			.filters {
				border-radius: 1.5rem;
			}
		}
	}
	@media only screen and (max-width: 800px) {
		.img_container {
			max-height: 23.1875rem;
			height: 100% !important;
			max-width: 25rem;
			width: 100% !important;
			border-radius: 2.5rem;
			overflow: hidden;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.latest_articles {
			grid-template-columns: 1fr;
		}
		.banner {
			div {
				grid-template-columns: auto;
				align-items: center;
			}
		}
		.b_img {
			width: 550px !important;
			margin-left: 0rem !important;
		}
	}
	@media only screen and (max-width: 700px) {
		.banner {
			div {
				grid-template-columns: auto;
				img {
					width: 100% !important;
					margin: 0 auto;
				}
			}
		}
	}
	@media only screen and (max-width: 600px) {
		.featured_articles {
			.left_section {
				.articles {
					.article {
						.latestimg {
							max-height: 220px;
						}
						.article-content {
							p {
								margin-bottom: 0.2rem;
							}
						}
					}
				}
			}
		}
		.latest_articles {
			gap: 0 !important;
			margin-block: 0.5rem;

			.right_section {
				border: none;
				padding: 1.2rem 0rem;
			}
		}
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

					small {
						line-height: 1.4rem !important;
						margin-top: 0.2rem;
					}
				}
			}
		}
		small {
			line-height: 1.4rem !important;
			margin-top: 0.2rem;
		}
	}
	@media only screen and (max-width: 480px) {
		.banner,
		.featured_articles,
		.latest_articles {
			padding-inline: 0.5rem !important;
		}
		.featured_articles {
			margin-top: 0rem;
		}
		.featured_articles {
			.left_section {
				.articles {
					.article {
						display: flex;
						flex-direction: column;
						.latestimg {
							height: 10rem;
							border-radius: 1rem 1rem 0rem 0rem !important;
						}
						.article-content {
							margin-bottom: 0.5rem;
							text-align: center;
							padding: 0rem 0.5rem 0.5rem 0.5rem !important;
							p {
								margin-block: 0.25rem !important;
							}
						}
					}
				}
			}
		}
		.banner {
			div {
				gap: 0rem;
			}
		}
	}
</style>
