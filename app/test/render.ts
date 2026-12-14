import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import { JSDOM } from 'jsdom'

// Se renderiza en Node (Container API) y se analiza con jsdom: en un entorno de pruebas jsdom, Vite no compila los .astro como servidor.
export async function renderPage(page: AstroComponentFactory, options: { props?: Record<string, unknown>; url?: string } = {}) {
  const container = await AstroContainer.create()
  const html = await container.renderToString(page, { props: options.props, request: new Request(`http://localhost${options.url ?? '/'}`) })
  return new JSDOM(html, { runScripts: 'outside-only' })
}

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

interface AxeWindow { axe: { run: (context: Document, options: object) => Promise<{ violations: { id: string }[] }> } }

function hasAxe(value: object): value is AxeWindow {
  return 'axe' in value
}

// El contraste se calculó por separado (SPEC-002) y jsdom no resuelve estilos; el resto de reglas WCAG A/AA sí aplica.
export async function accessibilityViolations(dom: JSDOM): Promise<string[]> {
  dom.window.eval(axeSource)
  if (!hasAxe(dom.window)) throw new Error('axe-core no se cargó en jsdom')
  const results = await dom.window.axe.run(dom.window.document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'], rules: { 'color-contrast': { enabled: false } } })
  return results.violations.map((violation) => violation.id)
}
