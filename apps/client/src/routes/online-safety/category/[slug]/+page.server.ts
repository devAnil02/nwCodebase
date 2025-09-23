import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../../../utils/fetch';

export async function load({ params }) {
	// Fetch blogs for the specific category
	// console.log(params,'params')
	const { data: filteredBlogs } = await fetchData(
		`blogs?filters[categories][slug][$eq]=${encodeURIComponent(params.slug)}&populate[thumbnail][populate]=*`
	);

	// Fetch category name
	const { data: category } = await fetchData(
		`categories?filters[slug][$eq]=${encodeURIComponent(params.slug)}`
	);

	// Process the data
	const processedBlogs =
		filteredBlogs?.map((blog) => ({
			...blog,
			thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail.url}` : null
		})) || [];

	return {
		blogs: processedBlogs,
		category: category[0]?.name || 'Category'
	};
}
