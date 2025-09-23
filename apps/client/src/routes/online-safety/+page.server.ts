import { fetchData } from '../../utils/fetch';
import { SERVER_URL } from '$env/static/private';

export async function load() {
	const [globalData, homeData] = await Promise.all([
		fetchData('global-setting?populate[scam_types]populate=*'),
		fetchData('home-page?populate[growth][populate]=*')
	]);

	return {
		scam_types: globalData.data.scam_types,
		growth: {
			...homeData.data.growth,
			banner_image: homeData.data.growth.banner_image?.url
				? `${SERVER_URL}${homeData.data.growth.banner_image.url}`
				: null,
			mobile_banner: homeData.data.growth.mobile_banner?.url
				? `${SERVER_URL}${homeData.data.growth.mobile_banner.url}`
				: null
		}
	};
}
