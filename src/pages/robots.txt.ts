import type { APIRoute } from "astro";

// Built from `site` in astro.config.mjs, so the sitemap URL follows the domain.
export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL("sitemap-index.xml", site);
  return new Response(`User-agent: *
Allow: /

Sitemap: ${sitemapURL.href}
`);
};
