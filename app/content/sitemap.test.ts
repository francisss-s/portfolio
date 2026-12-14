import { indexablePaths, sitemapXml } from './sitemap'
import { caseHref, cases } from './portfolio'

describe('Sitemap (SPEC-007 R3)', () => {
  it('lista las cinco páginas principales y los diez casos, sin la 404', () => {
    const paths = indexablePaths()
    expect(paths).toHaveLength(5 + cases.length)
    expect(paths.slice(0, 5)).toEqual(['', 'proyectos/', 'trayectoria/', 'perfil/', 'contacto/'])
    for (const item of cases) expect(paths).toContain(`${caseHref(item)}/`)
    expect(paths.some((path) => path.includes('404'))).toBe(false)
  })

  it('escribe URL absolutas en un urlset válido', () => {
    const xml = sitemapXml(['https://example.test/portfolio/', 'https://example.test/portfolio/a&b/'])
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
    expect(xml).toContain('<loc>https://example.test/portfolio/</loc>')
    expect(xml).toContain('<loc>https://example.test/portfolio/a&amp;b/</loc>')
  })
})

describe('Redirecciones (SPEC-007 R5)', () => {
  it('llevan a páginas que existen', async () => {
    const { default: config } = await import('../../astro.config.mjs')
    const targets = Object.values(config.redirects ?? {}).map((target) => (typeof target === 'string' ? target : target.destination))
    expect(targets.length).toBeGreaterThan(0)
    for (const target of targets) expect(indexablePaths()).toContain(target.replace(/^\//, ''))
  })
})
