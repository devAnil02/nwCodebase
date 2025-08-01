export async function load() {
	console.log('💡 server load function is running');

	return {
		somethingStatic: 'Hello from server!',
		testimonials: [] // or your real testimonials
	};
}
