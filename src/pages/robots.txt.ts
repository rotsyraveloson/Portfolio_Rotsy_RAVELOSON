import type { APIRoute } from 'astro';
import { withBase } from '../utils/site-path';

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('SITE_URL must be set in Astro config to generate robots.txt.');
  }

  const sitemapUrl = new URL(withBase('/sitemap-index.xml'), site).toString();
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
};
