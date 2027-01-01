// The pages search engines should list. The QR code page is left out.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const events = (await getCollection('events')).map(({ id }) => `/events/${id}/`).sort();
  const urls = ['/', '/hostel/', '/bar/', '/events/', ...events].map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
