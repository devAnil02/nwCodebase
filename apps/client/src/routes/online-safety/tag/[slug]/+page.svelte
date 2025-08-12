<script>
    import Wrapper from '$lib/components/Wrapper.svelte';
    import FreeServices from '$lib/components/FreeServices.svelte';
    import ScamTypes from '$lib/components/ScamTypes.svelte';
    import { formatDate, sliceText } from '../../../../utils/index.js';
    import { PUBLIC_SERVER_URL } from '$env/static/public';
    
    // State management
    let currentPage = $state(1);
    const perPage = 10;
    
    let pageData = $state(null);
    let blogs = $state([]);
    let categories = $state([]);
    let tags = $state([]);
    let scam_types = $state([]);
    let loading = $state(false);
    let error = $state(null);
    
    let searchQuery = $state('');
    let selectedTag = $state('');

    const { data } = $props();

    // Initialize with data from load function
    $effect(() => {
        if (data) {
            blogs = data.blogs || [];
            pageData = {
                heading: data.tag,
                sub_heading: `Articles in ${data.tag} tag`,
                description: `Browse all articles related to ${data.tag}`
            };
        }
    });

    // Computed properties
    let filteredBlogs = $derived(
        blogs.filter((blog) => {
            const matchesSearch =
                !searchQuery ||
                blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                blog.description.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesTag = !selectedTag || blog.tags.some((tag) => tag.slug === selectedTag);

            return matchesSearch && matchesTag;
        })
    );

    let totalPages = $derived(Math.ceil(filteredBlogs.length / perPage));
    let paginatedArticles = $derived(
        filteredBlogs.slice((currentPage - 1) * perPage, currentPage * perPage)
    );

    async function loadAdditionalData() {
        loading = true;
        try {
            // Fetch categories and tags in parallel
            const [categoriesRes, tagsRes, scamTypes] = await Promise.all([
                fetch(`${PUBLIC_SERVER_URL}/api/categories?populate=*`),
                fetch(`${PUBLIC_SERVER_URL}/api/tags?populate=*`),
                fetch(`${PUBLIC_SERVER_URL}/api/global-setting?populate[scam_types]populate=*`)
            ]);

            if (!categoriesRes.ok || !tagsRes.ok || !scamTypes.ok) {
                throw new Error('Failed to fetch additional data');
            }

            const [categoriesJson, tagsJson, scamTypesJson] = await Promise.all([
                categoriesRes.json(),
                tagsRes.json(),
                scamTypes.json()
            ]);

            categories = categoriesJson.data || [];
            tags = tagsJson.data || [];
            scam_types = scamTypesJson.data.scam_types || [];
        } catch (err) {
            error = err;
            console.error('Error loading additional data:', err);
        } finally {
            loading = false;
        }
    }

    function goToPage(page) {
        if (page >= 1 && page <= totalPages) {
            currentPage = page;
        }
    }

    function filterByTag(tagSlug) {
        currentPage = 1;
        selectedTag = tagSlug === selectedTag ? '' : tagSlug;
    }

    function clearFilters() {
        currentPage = 1;
        searchQuery = '';
        selectedTag = '';
    }

    // Load additional data on component mount
    loadAdditionalData();
</script>


{#if pageData}
    <Wrapper>
        <section class="banner" role="banner">
            <div>
                <span>
                    <h1>{pageData.heading}</h1>
                    <h4>{pageData.sub_heading}</h4>
                    <p>{pageData.description}</p>
                </span>
            </div>
        </section>

        <div class="main-container">
            <section class="featured_articles">
                <section class="left_section">
                    <!-- <h2>{pageData.heading} Articles</h2> -->
                    <div class="articles">
                        {#each paginatedArticles as article (article.id)}
                            <div class="article">
                                <div class="latestimg">
                                    <img src={article.thumbnail} alt={article.title} />
                                </div>
                                <div class="article-content">
                                    <h3><a href={`/online-safety/${article.slug}`}>{article.title}</a></h3>
                                    <p>{sliceText(article.description, 80)}</p>
                                    <span>Published: {formatDate(article.publishedAt)}</span>
                                </div>
                            </div>
                        {/each}
                    </div>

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
                </section>
            </section>

           
        </div>
    </Wrapper>
{/if}

{#if scam_types.length > 0}
    <FreeServices scamTypes={scam_types} />
{/if}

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

    .main-container {
        display: flex;
        /* grid-template-columns: 1fr 33%; */
        gap: 1.7rem;
        padding-top: 2rem;
    }

    .featured_articles {
        display: flex;
        flex-direction: column;
        width: 100%;
    }

    .left_section {
        width: 100%;
        /* h2 {
            color: var(--blue-color);
            font-weight: 500;
            font-size: var(--font-size-40);
            margin-bottom: 1rem;
        } */
    }

    .articles {
        display: grid; 
        gap: 1rem;
        grid-template-columns: 1fr 1fr !important;
        width: 100%;
        overflow: hidden;
    }

    .article {
        display: grid;
        width: 100%;
        border-radius: 2rem;
        grid-template-columns: 1fr 1fr;
        border: 1px solid #dadada;
        overflow: hidden;
        margin-bottom: 1.5rem;
    }

    .latestimg {
        height: 280px;
        overflow: hidden;
        border-radius: 2rem;
        position: relative;
    }

    .latestimg img {
        width: 100%;
        object-fit: cover;
        height: 100%;
    }

    .article-content {
        padding: 1rem 2rem;
    }

    .article-content h3 {
        font-size: var(--font-size-22);
        margin: 0 0 0.5rem 0;
    }

    .article-content p {
        margin-block: 1rem;
        color: #4b5563;
        line-height: 1.5;
    }

    .article-content span {
        color: #385173;
        font-size: var(--font-size-14);
    }

    .article:hover h3 {
        color: var(--blue-color);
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

    @media only screen and (max-width: 1100px) {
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

    @media only screen and (max-width: 1015px) {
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

    @media only screen and (max-width: 720px) {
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

    @media only screen and (max-width: 600px) {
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

    @media only screen and (max-width: 480px) {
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
                        text-align: center;
                        padding: 0rem 0.1rem 0.5rem 0.1rem !important;
                        p {
                            margin-block: 0.25rem !important;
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