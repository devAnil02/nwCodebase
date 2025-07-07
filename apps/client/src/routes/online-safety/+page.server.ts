// import { SERVER_URL } from '$env/static/private';
// import { fetchData } from '../../utils/fetch';

// export async function load({ url }) {
//     // Get filter values from URL params (server-side)
//     const searchQuery = url.searchParams.get('q') || '';
//     const selectedCategory = url.searchParams.get('category') || '';
//     const selectedTag = url.searchParams.get('tag') || '';
    
//     // Base query parameters
//     let queryParams = [];
    
//     // Always populate necessary relations
//     queryParams.push('populate[0]=thumbnail');
//     queryParams.push('populate[1]=categories');
//     queryParams.push('populate[2]=tags');
    
//     // Search filter
//     if (searchQuery) {
//         queryParams.push(`filters[$or][0][title][$contains]=${encodeURIComponent(searchQuery)}`);
//         queryParams.push(`filters[$or][1][description][$contains]=${encodeURIComponent(searchQuery)}`);
//     }
    
//     // Category filter - corrected to use categories.slug
//     if (selectedCategory) {
//         queryParams.push(`filters[categories][slug][$eq]=${encodeURIComponent(selectedCategory)}`);
//     }
    
//     // Tag filter
//     if (selectedTag) {
//         queryParams.push(`filters[tags][slug][$eq]=${encodeURIComponent(selectedTag)}`);
//     }
    
//     const blogsEndpoint = `blogs?${queryParams.join('&')}`;

//     try {
//         const { data: page } = await fetchData('blogs-page?populate[banner_image][populate]=*');
//         const { data: blogs } = await fetchData(blogsEndpoint);
//         const { data: featuredBlogs } = await fetchData('blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0');
//         const { data: categories } = await fetchData('categories?populate=*');
//         const { data: tags } = await fetchData('tags?populate=*');

//         // Process images
//         const newPage = {
//             ...page,
//             banner_image: `${SERVER_URL}${page.banner_image?.url}`,
//         };

//         const newBlogs = blogs?.map((blog: any) => ({
//             ...blog,
//             thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null,
//         }));

//         const newFeaturedBlogs = featuredBlogs.map((blog: any) => ({
//             ...blog,
//             thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null,
//         }));
        
//         return {
//             page: newPage,
//             blogs: newBlogs,
//             featuredBlogs: newFeaturedBlogs,
//             categories,
//             tags,
//             searchQuery,
//             selectedCategory,
//             selectedTag
//         };
//     } catch (error) {
//         console.error('Error fetching blog data:', error);
//         throw error;
//     }
// }