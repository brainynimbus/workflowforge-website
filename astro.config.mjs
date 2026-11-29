import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://brainynimbus.github.io',
  base: '/workflowforge-website',
  vite: { plugins: [tailwindcss()] },
});
