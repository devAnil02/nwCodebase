import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../../../utils/fetch';

export async function load({ params }) {
	// Fetch blogs for the specific category
	// console.log(params,'params')
	const { data: filteredBlogs } = await fetchData(
		`blogs?filters[tags][slug][$eq]=${encodeURIComponent(params.slug)}&populate[thumbnail][populate]=*`
	);

	// Fetch category name
	const { data: tag } = await fetchData(
		`tags?filters[slug][$eq]=${encodeURIComponent(params.slug)}`
	);

	// Process the data
	const processedBlogs =
		filteredBlogs?.map((blog) => ({
			...blog,
			thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail.url}` : null
		})) || [];

	return {
		blogs: processedBlogs,
		tag: tag[0]?.name || 'Tag'
	};
}
