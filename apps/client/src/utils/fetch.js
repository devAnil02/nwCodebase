import { PUBLIC_SERVER_TOKEN, PUBLIC_SERVER_URL } from '$env/static/public';

export const fetchData = async (endpoint, options) => {
	const cacheKey = `${endpoint}:${JSON.stringify(options)}`;

	try {
		const url = `${PUBLIC_SERVER_URL}/api/${endpoint}`;

		const response = await fetch(url, {
			headers: {
				Authorization: `Bearer ${PUBLIC_SERVER_TOKEN}`,
				'Content-Type': 'application/json'
			},

			...options
		});

		if (!response.ok) {
			if (response.status === 400) {
				return {
					data: null
				};
			}
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const result = await response.json();

		return result;
	} catch (error) {
		console.log(error, 'error');
		throw error;
	}
};
