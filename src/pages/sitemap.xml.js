// Sitemap from the built routes' sources of truth (sections and domains).
import { SECTIONS } from '../data/nav.mjs';
import { DOMAINS } from '../data/framework.mjs';

export function GET({ site }) {
  const paths = ['/', ...SECTIONS.map((s) => s.href), '/bibliography/', ...DOMAINS.map((d) => `/domains/${d.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
