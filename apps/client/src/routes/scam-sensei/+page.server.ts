import { fetchData } from '../../utils/fetch';
import { SERVER_URL } from '$env/static/private';

export async function load() {
	const { data } = await fetchData(
		'home-page?populate[testimonial][populate][testimonials][populate]=*'
	);

	const testimonials = data?.testimonial?.testimonials?.map((item: any) => ({
		...item,
		image: item.image?.url ? `${SERVER_URL}${item.image.url}` : null
	}));

	return {
		testimonials
	};
}
