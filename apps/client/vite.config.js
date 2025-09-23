import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		port: parseInt(process.env.VITE_PORT || '3000'),
		allowedHosts: ['.ngrok-free.dev', 'https://cephalic-transaudient-maryann.ngrok-free.dev '] // allows any ngrok subdomain
	},
	preview: {
		allowedHosts: ['staging.unscammed.com',' https://cephalic-transaudient-maryann.ngrok-free.dev', "unscammed.com", "www.unscammed.com"]
	}
});
