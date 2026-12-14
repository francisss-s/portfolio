// @ts-check
import { defineConfig } from 'astro/config'

// GitHub Pages publica bajo /<repo>; el workflow entrega ese prefijo en BASE_PATH.
const base = process.env.BASE_PATH ? `${process.env.BASE_PATH}/` : '/'

export default defineConfig({
  site: 'https://francisss-s.github.io',
  base,
  srcDir: './app',
  output: 'static',
  trailingSlash: 'ignore',
  // El CSS total es pequeño: en línea evita peticiones que bloquean el primer pintado (SPEC-007 R6).
  build: { inlineStylesheets: 'always' },
  // URL de la versión anterior del sitio. Las dos de West llevan a su caso único (SPEC-005 R4d).
  redirects: {
    '/proyectos/sistema-gestor-documental': `${base}trayectoria/modernizacion-documental/`,
    '/proyectos/planificacion-productiva-mrp': `${base}trayectoria/west/`,
    '/proyectos/optimizacion-rutas': `${base}trayectoria/west/`,
  },
})
