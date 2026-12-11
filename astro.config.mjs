// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Fully static build (dist/) for GitHub Pages: no SSR adapter.
export default defineConfig({
  site: 'https://dottorbooom.github.io',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
