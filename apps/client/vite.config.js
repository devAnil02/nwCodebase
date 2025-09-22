import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		port: parseInt(process.env.VITE_PORT || '3000'),
		allowedHosts: ['.ngrok-free.app'] // allows any ngrok subdomain
	},
	preview: {
		allowedHosts: ['staging.unscammed.com','https://c536915392b6.ngrok-free.app', "unscammed.com", "www.unscammed.com"]
	}
});
