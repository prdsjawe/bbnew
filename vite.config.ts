import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import svg from '@poppanator/sveltekit-svg';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit(),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide'
		}),
		svg({
			includePaths: ['./src/lib/components/icons/'],
			svgoOptions: {
				multipass: true,
				plugins: [{ name: 'removeAttrs', params: { attrs: '(fill|stroke)' } }]
			}
		})
	],
	resolve: {
		alias: {
			'@bookbrush': fileURLToPath(new URL('./src/', import.meta.url))
		}
	}
});
