// src/routes/+page.server.ts
import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../utils/fetch';

export async function load({ url }) {
	// console.log('URL', url);
	const searchQuery = url.searchParams.get('q') || '';
	// console.log('searchQuery:', searchQuery);
	let selectedCategory = url.searchParams.get('category') || '';
	// console.log('selectedCategory:', selectedCategory);
	let selectedTag = url.searchParams.get('tag') || '';
	// console.log('selectedTag:', selectedTag);

	// Fetch blogs with search filter if query exists
	const blogsEndpoint = searchQuery
		? `blogs?filters[$or][0][title][$contains]=${encodeURIComponent(searchQuery)}` +
			`&filters[$or][1][description][$contains]=${encodeURIComponent(searchQuery)}` +
			`&populate=*`
		: 'blogs?populate=*';

	// const { data: page } = await fetchData('blogs-page?populate[service_form][populate][features][populate]=*&populate[services][populate][features][populate]=*&populate[banner_image][populate]=*');
	const { data: page } = await fetchData('blogs-page?populate[banner_image][populate]=*');
	const { data: blogs } = await fetchData(blogsEndpoint);
	// console.log('blogs', blogs);

	// Featured blogs (unchanged)
	const { data: featuredBlogs } = await fetchData(
		'blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0'
	);
	const { data: categories } = await fetchData('categories?populate=*');
	const { data: tags } = await fetchData('tags?populate=*');

	// Process images and features (unchanged)
	// const serviceFormFeatures = page?.service_form?.features?.map((feature: any) => ({
	//     ...feature,
	//     icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
	// }));

	// const servicesFeatures = page?.services?.features?.map((feature: any) => ({
	//     ...feature,
	//     icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
	// }));

	const newPage = {
		...page,
		banner_image: `${SERVER_URL}${page.banner_image?.url}`
		// service_form: {
		//     ...page.service_form,
		//     features: serviceFormFeatures || []
		// },
		// services: {
		//     ...page.services,
		//     features: servicesFeatures || []
		// }
	};

	const newBlogs = blogs?.map((blog: any) => ({
		...blog,
		thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null
	}));

	const newFeaturedBlogs = featuredBlogs.map((blog: any) => ({
		...blog,
		thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null
	}));

	return {
		page: newPage,
		blogs: newBlogs,
		featuredBlogs: newFeaturedBlogs,
		categories,
		tags,
		searchQuery // Pass the query to the page
	};
}
