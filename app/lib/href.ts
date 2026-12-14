// Enlaces internos bajo el `base` de GitHub Pages (por ejemplo /portfolio/).
// Las páginas terminan en "/" (SPEC-007 R3): es su URL canónica y la que publica el sitemap; GitHub Pages
// responde a la versión sin barra con un 301. Los archivos (favicon.svg, sitemap.xml…) quedan tal cual.
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
  const relative = path.replace(/^\//, '')
  const isPage = relative !== '' && !relative.endsWith('/') && !/\.[a-z0-9]+$/i.test(relative)
  return `${base}${relative}${isPage ? '/' : ''}`
}

export function isCurrentSection(pathname: string, section: string): boolean {
  const relative = pathname.slice(href().length - 1).replace(/\/$/, '') || '/'
  if (section === '') return relative === '/'
  return relative === `/${section}` || relative.startsWith(`/${section}/`)
}
