import { fetchData } from '../../../utils/fetch';
import { SERVER_URL } from '$env/static/private';
import { error } from '@sveltejs/kit';

export async function load({ params, depends, url }) {
    // Force fresh data on every load
    depends(`app:blog:${params.slug}`);
    
    // Add cache-busting parameters
    const cacheBuster = Date.now();
    const [blogRes, pageRes, featuredRes] = await Promise.all([
        fetchData(`blogs?filters[slug][$eq]=${params.slug}&populate=*&cb=${cacheBuster}`),
        fetchData(`blogs-page?populate[banner_image][populate]=*&cb=${cacheBuster}`),
        fetchData(`blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&cb=${cacheBuster}`)
    ]);

    // Validate response
    if (!blogRes.data?.length || blogRes.data[0].slug !== params.slug) {
        throw error(404, 'Blog post not found');
    }

    // Transform data
    const blog = {
        ...blogRes.data[0],
        thumbnail: blogRes.data[0].thumbnail?.url 
            ? `${SERVER_URL}${blogRes.data[0].thumbnail.url}`
            : null
    };

    const page = {
        ...pageRes.data,
        banner_image: pageRes.data.banner_image?.url
            ? `${SERVER_URL}${pageRes.data.banner_image.url}`
            : null
    };

    const featuredBlogs = featuredRes.data.map(blog => ({
        ...blog,
        thumbnail: blog.thumbnail?.url
            ? `${SERVER_URL}${blog.thumbnail.url}`
            : null
    }));

    console.log('Server data loaded for:', params.slug);
    
    return {
        blog,
        page,
        featuredBlogs,
        // Include version identifier
        version: cacheBuster
    };
}