// src/routes/+page.server.ts

import { SERVER_URL } from '$env/static/private';
import { fetchData } from '../../utils/fetch';

export async function load() {
	const { data: page } = await fetchData('blogs-page?populate[service_form][populate][features][populate]=*&populate[services][populate][features][populate]=*&populate[banner_image][populate]=*');
	const { data: blogs } = await fetchData('blogs?populate=*');
	// Featured blogs 
	const { data: featuredBlogs } = await fetchData('blogs?filters[featured][$eq]=true&populate=*&pagination[limit]=2&pagination[start]=0')
	const { data: categories } = await fetchData('categories?populate=*')
	const { data: tags } = await fetchData('tags?populate=*')
	console.log(categories, tags, 'tags')
	const serviceFormFeatures = page?.service_form?.features?.map((feature: any) => ({
		...feature,
		icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,
	}));

	const servicesFeatures = page?.services?.features?.map((feature: any) => ({
		...feature,
		icon: feature.icon?.url ? `${SERVER_URL}${feature.icon?.url}` : null,

	}));

	const newPage = {
		...page,
		banner_image: `${SERVER_URL}${page.banner_image?.url}`,
		service_form: {
			...page.service_form,
			features: serviceFormFeatures || []
		},
		services: {
			...page.services,
			features: servicesFeatures || []
		}
	}

	const newBlogs = blogs?.map((blog: any) => ({
		...blog,
		thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null,
	}));

	const newFeaturedBlogs = featuredBlogs.map((blog: any) => ({
		...blog,
		thumbnail: blog.thumbnail?.url ? `${SERVER_URL}${blog.thumbnail?.url}` : null,
	}));

	

	return {
		page: newPage,
		blogs: newBlogs,
		featuredBlogs: newFeaturedBlogs,
		categories,
		tags
	}
}
