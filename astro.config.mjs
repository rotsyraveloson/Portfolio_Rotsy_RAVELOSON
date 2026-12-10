// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

const fileEnv = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const SITE_URL =
  process.env.SITE_URL ??
  fileEnv.SITE_URL ??
  'https://rotsyraveloson.github.io';
const PAGES_BASE = (process.env.PAGES_BASE ?? '/').replace(/\/+$/, '') || '/';
const BASE_PATH = PAGES_BASE === '/' ? '' : PAGES_BASE;

if (process.env.VERCEL && !process.env.SITE_URL) {
  throw new Error('Set SITE_URL in Vercel project settings before building.');
}

export default defineConfig({
  site: SITE_URL,
  base: PAGES_BASE,
  integrations: [
    sitemap({
      filter: (page) => new URL(page).pathname !== `${BASE_PATH}/`
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});