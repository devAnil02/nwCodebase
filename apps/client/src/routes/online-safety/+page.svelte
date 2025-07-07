<!-- <script context="module">
	export async function load({ fetch, url }) {
		// Get filter values from URL params (server-side)
		const searchQuery = url.searchParams.get('q') || '';
		const selectedCategory = url.searchParams.get('category') || '';
		const selectedTag = url.searchParams.get('tag') || '';

		// Base query parameters
		let queryParams = [];

		// Always populate necessary relations
		queryParams.push('populate[0]=thumbnail');
		queryParams.push('populate[1]=categories');
		queryParams.push('populate[2]=tags');

		// Search filter
		if (searchQuery) {
			queryParams.push(`filters[$or][0][title][$contains]=${encodeURIComponent(searchQuery)}`);
			queryParams.push(
				`filters[$or][1][description][$contains]=${encodeURIComponent(searchQuery)}`
			);
		}

		// Category filter - corrected to use categories.slug
		if (selectedCategory) {
			queryParams.push(`filters[categories][slug][$eq]=${encodeURIComponent(selectedCategory)}`);
		}

		// Tag filter
		if (selectedTag) {
			queryParams.push(`filters[tags][slug][$eq]=${encodeURIComponent(selectedTag)}`);
		}

		const blogsEndpoint = `blogs?${queryParams.join('&')}`;

		try {
			const pageData = await fetch('blogs-page?populate[banner_image][populate]=*');
			const page = await pageData.json()
			const blogsData = await fetch(blogsEndpoint);
			const blogs = await blogsData.json()
			const featuredData = await fetch(
				'blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0'
			);
			const featuredBlogs = await featuredData.json();
			const categoriesData = await fetch('categories?populate=*');
			const categories = await categoriesData.json();
			const tagsData = await fetch('tags?populate=*');
			const tags = await tagsData.json();

			// Process images
			const newPage = {
				...page,
				banner_image: `${SERVER_URL}${page.banner_image?.url}`
			};

			const newBlogs = blogs?.map((blog) => ({
				...blog,
				thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null
			}));

			const newFeaturedBlogs = featuredBlogs.map((blog) => ({
				...blog,
				thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null
			}));

			return {
				page: newPage,
				blogs: newBlogs,
				featuredBlogs: newFeaturedBlogs,
				categories,
				tags,
				searchQuery,
				selectedCategory,
				selectedTag
			};
		} catch (error) {
			console.error('Error fetching blog data:', error);
			throw error;
		}
	}
</script>

<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import { formatDate } from '../../utils/index.js';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { fetch } from '../../utils/fetch.js';
	import { PUBLIC_SERVER_URL } from '$env/static/public';
	import { json } from '@sveltejs/kit';

	let currentPage = 1;
	const perPage = 4;

	export let data;
	const { page: pageData, featuredBlogs, blogs, categories, tags, scam_types } = data;
	let searchQuery = $page.url.searchParams.get('q') || '';
	let selectedCategory = $page.url.searchParams.get('category') || '';
	let selectedTag = $page.url.searchParams.get('tag') || '';

	// Use data.blogs which now comes pre-filtered from the server
	$: filteredBlogs = data.blogs;
	$: totalPages = Math.ceil(filteredBlogs?.length / perPage);
	$: paginatedArticles = filteredBlogs.slice((currentPage - 1) * perPage, currentPage * perPage);

	// async function handleSearch() {
	// 	currentPage = 1;
	// 	// Navigate to the same page but with search query
	// 	// await navigate(`/online-safety?q=${encodeURIComponent(searchQuery)}`, {
	// 	// 	replaceState: true,
	// 	// 	keepFocus: true,
	// 	// 	noScroll: true
	// 	// });
	// 	goto(`/online-safety?q=${encodeURIComponent(searchQuery)}`, {
	// 		replaceState: true,
	// 		keepFocus: true,
	// 		noScroll: true
	// 	});
	// }
	function goToPage(page) {
		if (page >= 1 && page <= totalPages) {
			currentPage = page;
		}
	}

	async function handleSearch() {
		currentPage = 1;
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			// replaceState: true,
			keepFocus: true
			// noScroll: true,
			// invalidate:'all'
		});
		window.location.reload();
	}

	async function filterByCategory(categorySlug) {
		currentPage = 1;
		selectedCategory = categorySlug === selectedCategory ? '' : categorySlug;
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			// replaceState: true,
			// noScroll: true,
			// invalidate:'all'
		});
		window.location.reload();
	}

	async function filterByTag(tagSlug) {
		currentPage = 1;
		selectedTag = tagSlug === selectedTag ? '' : tagSlug;
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			// replaceState: true,
			// noScroll: true,
			// invalidate:'all'
		});
		window.location.reload();
	}

	// Clear all filters
	async function clearFilters() {
		currentPage = 1;
		searchQuery = '';
		selectedCategory = '';
		selectedTag = '';
		await goto('/online-safety', {
			replaceState: true,
			noScroll: true
		});
		window.location.reload();
	}

	// async function fetchBlogs() {
	// 	// Build the filter query for Strapi
	// 	let filters = [];

	// 	if (searchQuery) {
	// 		filters.push(`filters[$or][0][title][$contains]=${encodeURIComponent(searchQuery)}`);
	// 		filters.push(`filters[$or][1][description][$contains]=${encodeURIComponent(searchQuery)}`);
	// 	}

	// 	if (selectedCategory) {
	// 		filters.push(`filters[category][slug][$eq]=${encodeURIComponent(selectedCategory)}`);
	// 	}

	// 	if (selectedTag) {
	// 		filters.push(`filters[tags][slug][$eq]=${encodeURIComponent(selectedTag)}`);
	// 	}

	// 	const blogsEndpoint = filters.length
	// 		? `blogs?${filters.join('&')}&populate=*`
	// 		: 'blogs?populate=*';

	// 	const data = await fetch(`${PUBLIC_SERVER_URL}/${blogsEndpoint}`);
	// 	console.log(data, 'data');
	// 	const result = await data.json();
	// 	console.log(result, 'result');
	// 	return blogs;
	// }
	// const fetchedBlogs = fetchBlogs();
	// console.log(fetchedBlogs, 'fetchblogs');
</script> -->
<script>
	import Wrapper from '$lib/components/Wrapper.svelte';
	import FreeServices from '$lib/components/FreeServices.svelte';
	import ScamTypes from '$lib/components/ScamTypes.svelte';
	import { formatDate } from '../../utils/index.js';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { PUBLIC_SERVER_URL } from '$env/static/public';

	// State management
	let currentPage = $state(1);
	const perPage = 4;
	
	let pageData = $state(null);
	let featuredBlogs = $state([]);
	let blogs = $state([]);
	let categories = $state([]);
	let tags = $state([]);
	let scam_types = $state([]);
	let loading = $state(false);
	let error = $state(null);

	let searchQuery = $state('');
	let selectedCategory = $state('');
	let selectedTag = $state('');

	// Initialize with URL params
	$effect(() => {
		// searchQuery = $page.url.searchParams.get('q') || searchQuery;
		selectedCategory = $page.url.searchParams.get('category') || '';
		selectedTag = $page.url.searchParams.get('tag') || '';
		loadData();
	});


	// Computed properties
	let filteredBlogs = $derived(
		blogs.filter(blog => {
			const matchesSearch = !searchQuery || 
				blog.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
				blog.description.toLowerCase().includes(searchQuery.toLowerCase());
			
			const matchesCategory = !selectedCategory || 
				blog.categories.some(cat => cat.slug === selectedCategory);
			
			const matchesTag = !selectedTag || 
				blog.tags.some(tag => tag.slug === selectedTag);
			
			return matchesSearch && matchesCategory && matchesTag;
		})
	);

	let totalPages = $derived(Math.ceil(filteredBlogs.length / perPage));
	let paginatedArticles = $derived(filteredBlogs.slice((currentPage - 1) * perPage, currentPage * perPage));

	async function loadData() {
		loading = true;
		try {
			// Build query parameters
			let queryParams = [];
			
			// Always populate necessary relations
			queryParams.push('populate[0]=thumbnail');
			queryParams.push('populate[1]=categories');
			queryParams.push('populate[2]=tags');
			
			// Search filter
			if (searchQuery) {
				queryParams.push(`filters[$or][0][title][$contains]=${encodeURIComponent(searchQuery)}`);
				queryParams.push(`filters[$or][1][description][$contains]=${encodeURIComponent(searchQuery)}`);
			}
			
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
			const [pageRes, blogsRes, featuredRes, categoriesRes, tagsRes] = await Promise.all([
				fetch(`${PUBLIC_SERVER_URL}/api/blogs-page?populate[banner_image][populate]=*`),
				fetch(`${PUBLIC_SERVER_URL}/api/${blogsEndpoint}`),
				fetch(`${PUBLIC_SERVER_URL}/api/blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0`),
				fetch(`${PUBLIC_SERVER_URL}/api/categories?populate=*`),
				fetch(`${PUBLIC_SERVER_URL}/api/tags?populate=*`)
			]);

			if (!pageRes.ok || !blogsRes.ok || !featuredRes.ok || !categoriesRes.ok || !tagsRes.ok) {
				throw new Error('Failed to fetch data');
			}

			const [pageJson, blogsJson, featuredJson, categoriesJson, tagsJson] = await Promise.all([
				pageRes.json(),
				blogsRes.json(),
				featuredRes.json(),
				categoriesRes.json(),
				tagsRes.json()
			]);

			// Process data
			pageData = {
				...pageJson.data,
				banner_image: pageJson.data.banner_image?.url 
					? `${PUBLIC_SERVER_URL}${pageJson.data.banner_image.url}` 
					: null
			};

			blogs = blogsJson.data?.map(blog => ({
				...blog,
				thumbnail: blog.thumbnail?.url 
					? `${PUBLIC_SERVER_URL}${blog.thumbnail.url}` 
					: null
			})) || [];

			featuredBlogs = featuredJson.data?.map(blog => ({
				...blog,
				thumbnail: blog.thumbnail?.url 
					? `${PUBLIC_SERVER_URL}${blog.thumbnail.url}` 
					: null
			})) || [];
			categories = categoriesJson.data || [];
			tags = tagsJson.data || [];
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
		currentPage = 1;
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);
		
		await goto(`/online-safety?${params.toString()}`, {
			keepFocus: true,
			noScroll:true
		});
		// No need to reload since we're using client-side data
	}

	async function filterByCategory(categorySlug) {
		currentPage = 1;
		selectedCategory = categorySlug === selectedCategory ? '' : categorySlug;
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			keepFocus: true,
			noScroll:true
		});
	}

	async function filterByTag(tagSlug) {
		currentPage = 1;
		selectedTag = tagSlug === selectedTag ? '' : tagSlug;
		const params = new URLSearchParams();
		if (searchQuery) params.set('q', searchQuery);
		if (selectedCategory) params.set('category', selectedCategory);
		if (selectedTag) params.set('tag', selectedTag);

		await goto(`/online-safety?${params.toString()}`, {
			keepFocus: true,
			noScroll:true
		});
	}

	async function clearFilters() {
		currentPage = 1;
		searchQuery = '';
		selectedCategory = '';
		selectedTag = '';
		await goto('/online-safety', {
			replaceState: true,
			noScroll: true,
			noScroll:true
		});
	}
</script>

{#if pageData}
<Wrapper>
	<section class="banner" role="banner">
		<div>
			<span>
				<h1>{pageData?.heading}</h1>
				<h4>{pageData?.sub_heading}</h4>
				<p>
					{pageData?.description}
				</p>
			</span>
			<img src={pageData?.banner_image} alt="blog banner" width="100%" />
		</div>
	</section>
	
	<!-- featured articles -->

	<section class="featured_articles">
		<div>
			<h2>Featured Articles</h2>
			<div class="articles">
				{#each featuredBlogs as article (article.id)}
					<a href={`/online-safety/${article.slug}`} class="article" key={article.id}>
						<img src={article.thumbnail} alt={article.title} width="100%" />
						<div class="article-content">
							<h3>{article.title}</h3>
							<p>{article.description}</p>
							<span>Published: {formatDate(article.publishedAt)} </span>
						</div>
					</a>
				{/each}
			</div>
		</div>
		<div class="sidebar">
			<section class="search-bar">
				<input
					type="text"
					placeholder="Search Blog"
					value={searchQuery}
					onchange={(e) => {
						searchQuery = e.target?.value || ''
						// handleSearch()
					}}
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
	</section>

	<div class="latest_articles">
		<section class="left_section">
			<h2>Latest Articles</h2>
			<div class="articles">
				{#each blogs as article (article.id)}
					<div class="article" key={article.id}>
						<div class="latestimg">
							<img src={article.thumbnail} alt={article.title} />
						</div>
						<div class="article-content">
							<h3><a href={`/online-safety/${article.slug}`}>{article.title}</a></h3>
							<p>{article.description}</p>
							<span>Published: {formatDate(article.publishedAt)} </span>
						</div>
					</div>
				{/each}
			</div>

			<div class="pagination">
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button onclick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}
					><img src="paginationleft.svg" alt="left" /></button
				>
				<div>
					{#each Array(totalPages) as _, i}
						<button class:active={currentPage === i + 1} onclick={() => goToPage(i + 1)}>
							{i + 1}
						</button>
					{/each}
				</div>
				<!-- svelte-ignore a11y_consider_explicit_label -->
				<button
					class="next"
					onclick={() => goToPage(currentPage + 1)}
					disabled={currentPage === totalPages}><img src="paginationleft.svg" alt="right" /></button
				>
			</div>
		</section>

		<section class="right_section">
			<h4>Popular Blogs</h4>
			<div class="articles">
				{#each blogs as article (article.id)}
					<div class="article" key={article.id}>
						<div>
							<img src={article.thumbnail} alt={article.title} />
						</div>
						<div class="article-content">
							<h3><a href={`/online-safety/${article.slug}`}>{article.title}</a></h3>
							<small>{article.description}</small>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</div>
</Wrapper>
{/if}
<FreeServices scamTypes={scam_types} />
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
				font-weight: 500;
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
		.article {
			max-width: 450px;
		}
		h2 {
			color: var(--blue-color);
			font-weight: 500;
			font-size: var(--font-size-40);
			margin-bottom: 1.5rem;
		}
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
				/* box-shadow: 0 0 0 1px #dadada; */
				transition: all 0.3s ease-in-out;
				box-sizing: border-box;
				&::placeholder {
					color: #919191e0;
				}
			}

			/* Search svg icon */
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
			background-color: #f3fbff;
			/* height: 82%; */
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
		display: grid;
		grid-template-columns: 1fr 33%;
		gap: 1rem;
		margin-block: 2rem;
		.left_section {
			h2 {
				color: var(--blue-color);
				font-weight: 500;
				/* font-size: clamp(1.5rem, 2vw, 2rem); */
				font-size: var(--font-size-40);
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
