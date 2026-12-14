// Sitemap del portafolio (SPEC-007 R3): páginas indexables, sin la 404 ni las redirecciones.
import { caseHref, cases } from './portfolio'

const mainPages = ['', 'proyectos', 'trayectoria', 'perfil', 'contacto'] as const

/** Rutas relativas al `base`, con barra final como la URL canónica del build (formato `directory`). */
export function indexablePaths(): string[] {
  return [...mainPages, ...cases.map(caseHref)].map((path) => (path ? `${path}/` : ''))
}

export function sitemapXml(urls: readonly string[]): string {
  const entries = urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
}

function escapeXml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
