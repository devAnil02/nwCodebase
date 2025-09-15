import { PUBLIC_SERVER_TOKEN, PUBLIC_SERVER_URL } from '$env/static/public';

// Provide default values if environment variables are not set
const SERVER_URL = PUBLIC_SERVER_URL || 'http://localhost:3000';
const SERVER_TOKEN = PUBLIC_SERVER_TOKEN || 'your-strapi-token-here';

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
