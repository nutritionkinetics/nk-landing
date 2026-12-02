// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

export default defineConfig({
  // PENDIENTE: define PUBLIC_SITE_URL con el dominio final (se usa en sitemap, canonical y Open Graph).
  site: env.PUBLIC_SITE_URL || 'https://nutritionkinetics.mx',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/aviso-de-privacidad') })],
  build: { inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
