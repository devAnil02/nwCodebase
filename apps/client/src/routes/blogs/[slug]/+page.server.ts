import { error } from '@sveltejs/kit';
import { fetchData } from '../../../utils/fetch';
import { SERVER_URL } from '$env/static/private';
const articles = [
	{
		id: 1,
		title: 'Romance Scam Warning',
		date: '19 OCT 2022',
		excerpt:
			'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
		image: 'blog1.png',
		duration: '9 min read',
		slug: 'romance-scam-warning'
	},
	{
		id: 2,
		title: 'How We Scammed a Money Scammer',
		date: '19 OCT 2022',
		excerpt:
			'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
		image: 'blog2.png',
		duration: '9 min read',
		slug: 'how-we-scammed-a-money-sammer'
	},
	{
		id: 3,
		title: 'How We Scammed a Money Scammer',
		date: '19 OCT 2022',
		excerpt:
			'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
		image: 'blog2.png',
		duration: '9 min read',
		slug: 'how-we-scammed-a-money-scammer'
	},
	{
		id: 4,
		title: 'How We Scammed a Money Scammer',
		date: '19 OCT 2022',
		excerpt:
			'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
		image: 'blog2.png',
		duration: '9 min read',
		slug: 'how-we-scammed-a-money-scammer'
	},
	{
		id: 5,
		title: 'How We Scammed a Money Scammer',
		date: '19 OCT 2022',
		excerpt:
			'At UNSCAMMED, we are committed to fighting online financial fraud and protecting individuals and businesses from scams. In today’s digital world...',
		image: 'blog2.png',
		duration: '9 min read',
		slug: 'how-we-scammed-a-money-scammer'
	}
];

export async function load({ params }) {
	const { data } = await fetchData(`blogs?filters[slug][$eq]=${params.slug}&populate=*`);
	const { data: page } = await fetchData('blogs-page?populate[service_form][populate][features][populate]=*&populate[services][populate][features][populate]=*&populate[banner_image][populate]=*');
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
	const blog = data?.length ? {
		...data[0],
		thumbnail: data[0].thumbnail?.url ? `${SERVER_URL}${data[0].thumbnail?.url}` : null,
	} : {}
	return { blog:blog, page: newPage };
}

