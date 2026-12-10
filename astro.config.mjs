// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

const fileEnv = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const SITE_URL = process.env.SITE_URL ?? fileEnv.SITE_URL ?? 'https://example.com';

if (process.env.VERCEL && !process.env.SITE_URL) {
  throw new Error('Set SITE_URL in Vercel project settings before building.');
}

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => new URL(page).pathname !== '/'
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});