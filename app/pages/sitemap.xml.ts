import type { APIRoute } from 'astro'
import { indexablePaths, sitemapXml } from '../content/sitemap'
import { href } from '../lib/href'

// Endpoint estático: se genera en el build junto a las páginas (SPEC-007 R3).
export const GET: APIRoute = ({ site, url }) => {
  const origin = site ?? url
  const urls = indexablePaths().map((path) => new URL(href(path), origin).href)
  return new Response(sitemapXml(urls), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
