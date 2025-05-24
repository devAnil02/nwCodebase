import { SERVER_TOKEN, SERVER_URL } from "$env/static/private";
// interface FetchOptions extends RequestInit {
// 	cacheStrategy?: 'force-cache' | 'no-store' | 'revalidate' | 'network-only';
// 	revalidate?: number;
// 	tags?: string[];
// 	timeout?: number; // New timeout option
// }

// Cache for memoization (in-memory cache)
const responseCache = new Map();
const CACHE_TTL = 60_000; // 1 minute cache lifetime

export const fetchData = async (
	endpoint,
	options
)=> {
	const cacheKey = `${endpoint}:${JSON.stringify(options)}`;

	try {
		const url = `${SERVER_URL}/api/${endpoint}`;

		const response = await fetch(url, {
			headers: {
				Authorization: `Bearer ${SERVER_TOKEN}`,
				'Content-Type': 'application/json',
			},

			...options
		});


		if (!response.ok) {
			// console.error(`[API] Request failed: ${endpoint}`, {
			//   status: response.status,
			//   statusText: response.statusText,
			//   duration: `${duration.toFixed(2)}ms`,
			// });
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const result = await response.json();

		// Cache the response
		// if (options.cacheStrategy !== 'no-store') {
		// 	responseCache.set(cacheKey, {
		// 		data: result,
		// 		timestamp: Date.now()
		// 	});
		// }
		return result ;
	} catch (error) {

		// console.error(`[API] Request error: ${endpoint}`, {
		//   error: error instanceof Error ? error.message : 'Unknown error',
		//   duration: `${(endTime - startTime).toFixed(2)}ms`,
		// });

		// Return cached data if available (error fallback)
		// if (options.cacheStrategy !== 'no-store') {
		// 	const cached = responseCache.get(cacheKey);
		// 	if (cached) {
		// 		// console.warn(`[API] Using cached data due to error: ${endpoint}`);
		// 		return cached.data ;
		// 	}
		// }
console.log(error,'error')
		throw error;
	}
};
