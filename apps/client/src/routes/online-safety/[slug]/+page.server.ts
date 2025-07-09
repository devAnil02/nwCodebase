
import { fetchData } from '../../../utils/fetch';
import { SERVER_URL } from '$env/static/private';


export async function load({ params }) {
	const { data } = await fetchData(`blogs?filters[slug][$eq]=${params.slug}&populate=*`);
	const { data: page } = await fetchData('blogs-page?populate[banner_image][populate]=*');
	// const { data: page } = await fetchData('blogs-page?populate[service_form][populate][features][populate]=*&populate[services][populate][features][populate]=*&populate[banner_image][populate]=*');
	const { data: featuredBlogs } = await fetchData('blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0')

	// const serviceFormFeatures = page?.service_form?.features?.map((feature: any) => ({
	// 	...feature,
	// 	icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
	// }));

	// const servicesFeatures = page?.services?.features?.map((feature: any) => ({
	// 	...feature,
	// 	icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
	// }));

	const newPage = {
		...page,
		banner_image: `${SERVER_URL}${page.banner_image?.url}`,
		// service_form: {
		// 	...page.service_form,
		// 	features: serviceFormFeatures || []
		// },
		// services: {
		// 	...page.services,
		// 	features: servicesFeatures || []
		// }
	}
	const newFeaturedBlogs = featuredBlogs.map((blog: any) => ({
		...blog,
		thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null,
	}));
	const blog = data?.length ? {
		...data[0],
		thumbnail: data[0].thumbnail?.url ? `${SERVER_URL}${data[0].thumbnail?.url}` : null,
	} : {}
	return { blog: blog, page: newPage, featuredBlogs: newFeaturedBlogs };
}

