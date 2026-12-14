import Home from '../pages/index.astro'
import Projects from '../pages/proyectos/index.astro'
import ProjectCase from '../pages/proyectos/[slug].astro'
import WorkCase from '../pages/trayectoria/[slug].astro'
import Trajectory from '../pages/trayectoria/index.astro'
import Profile from '../pages/perfil.astro'
import Contact from '../pages/contacto.astro'
import NotFound from '../pages/404.astro'
import { cases, findCase, home } from '../content/portfolio'
import { casesUsing, stackLayers } from '../content/stack'
import { accessibilityViolations, renderPage } from './render'

// Dos elementos con el mismo nombre en una página anulan la View Transition.
function transitionNames(doc: Document) {
  return [...doc.querySelectorAll<HTMLElement>('[style*="view-transition-name"], [data-astro-transition-scope]')]
    .map((node) => node.style.getPropertyValue('view-transition-name') || 'vitral')
    .filter((name) => name !== 'none')
}

function expectUniqueTransitionNames(doc: Document) {
  const names = transitionNames(doc)
  expect(new Set(names).size).toBe(names.length)
}

const headings = (doc: Document) => [...doc.querySelectorAll('h1, h2')].map((node) => node.textContent?.replace(/\s+/g, ' ').trim())

async function expectAccessible(dom: Awaited<ReturnType<typeof renderPage>>) {
  expect(await accessibilityViolations(dom)).toEqual([])
}

async function render(...args: Parameters<typeof renderPage>) {
  const dom = await renderPage(...args)
  return { dom, doc: dom.window.document }
}

describe('Inicio', () => {
  it('presenta a Francisco con ficha resumen y la experiencia antes que los proyectos propios', async () => {
    const { doc } = await render(Home)
    expect(doc.querySelectorAll('h1')).toHaveLength(1)
    expect(doc.querySelector('h1')?.textContent).toContain('Francisco')
    expect([...doc.querySelectorAll('.facts dt')].map((node) => node.textContent)).toEqual(['Busco', 'Experiencia', 'Stack', 'Formación'])
    const order = headings(doc)
    const experience = order.findIndex((text) => text?.startsWith('Trabajo que llegó'))
    const ownProjects = order.findIndex((text) => text?.startsWith('Lo que construyo'))
    expect(experience).toBeGreaterThan(-1)
    expect(experience).toBeLessThan(ownProjects)
    expect(doc.querySelector('.main-nav [aria-current="page"]')?.textContent).toBe('Inicio')
    expect(doc.querySelector('a.skip')?.getAttribute('href')).toBe('#contenido')
  })

  it('marca las miniaturas como origen de la transición del vitral', async () => {
    const { doc } = await render(Home)
    // MARCOR destacado, CyD y West, y los dos proyectos propios destacados.
    const cards = doc.querySelectorAll('[data-vitral-source]')
    expect(cards).toHaveLength(5)
    for (const card of cards) expect(card.querySelector('[data-vitral-thumb]')?.getAttribute('alt')).toBe('')
    expect(doc.querySelectorAll('[data-vitral]')).toHaveLength(1)
    expectUniqueTransitionNames(doc)
  })

  it('destaca la experiencia actual con su flujo y deja las anteriores como secundarias (SPEC-006 R2)', async () => {
    const { doc } = await render(Home)
    const section = doc.querySelector('#heading-experiencia')?.closest('section')
    const first = section?.querySelector('article')
    expect(first?.classList.contains('feature')).toBe(true)
    expect(first?.querySelector('.feature-label')?.textContent).toBe('MARCOR · Desarrollo Informático')
    expect(first?.querySelector('.feature-status strong')?.textContent).toBe('Actual')
    expect(first?.querySelector('a')?.getAttribute('href')).toBe('/trayectoria/marcor/')
    expect([...(first?.querySelectorAll('.mini-flow li') ?? [])].map((node) => node.textContent)).toEqual(['Oficina Técnica', 'Adquisiciones', 'Bodega Central', 'Bodega de Obra'])
    expect([...(section?.querySelectorAll('.previous .entry-label') ?? [])].map((node) => node.textContent)).toEqual(['CyD Tecnología · Backend Developer', 'West Ingeniería · Ingeniero de Software'])
  })

  it('reúne los demás proyectos propios en el taller, sin repetir los destacados', async () => {
    const { doc } = await render(Home)
    const names = [...doc.querySelectorAll('.workshop strong')].map((node) => node.textContent)
    const featured: string[] = home.stories.map((story) => story.case)
    expect(names).toEqual(cases.filter((item) => item.category !== 'laboral' && !featured.includes(item.slug)).map((item) => item.name))
  })

  it('nombra cada proyecto propio igual que su caso', async () => {
    const { doc } = await render(Home)
    const titles = [...doc.querySelectorAll('.home-block--noche .card-title')].map((node) => node.textContent)
    expect(titles).toEqual(home.stories.map((story) => findCase(story.case).question))
  })

  it('no tiene violaciones de accesibilidad automatizables', async () => {
    await expectAccessible((await render(Home)).dom)
  })

  it('declara la vista previa para compartir y la URL canónica (SPEC-007 R1)', async () => {
    const { doc } = await render(Home)
    const meta = (selector: string) => doc.querySelector(selector)?.getAttribute('content')
    expect(meta('meta[property="og:image"]')).toMatch(/^https?:\/\/.+\/og-image\.jpg$/)
    expect(meta('meta[property="og:image:alt"]')).toBeTruthy()
    expect(meta('meta[name="twitter:card"]')).toBe('summary_large_image')
    expect(meta('meta[property="og:url"]')).toBe(doc.querySelector('link[rel="canonical"]')?.getAttribute('href'))
    expect(doc.querySelector('link[rel="sitemap"]')?.getAttribute('href')).toBe('/sitemap.xml')
  })

  it('enlaza las páginas por su URL canónica, con barra final (SPEC-007 R3)', async () => {
    const { doc } = await render(Home)
    const internal = [...doc.querySelectorAll('a[href^="/"]')].map((link) => link.getAttribute('href') ?? '')
    expect(internal.length).toBeGreaterThan(5)
    expect(internal.filter((path) => !path.endsWith('/'))).toEqual([])
  })

  it('publica a Francisco como Person de schema.org (SPEC-007 R2)', async () => {
    const { doc } = await render(Home)
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]')
    expect(scripts).toHaveLength(1)
    const data: unknown = JSON.parse(scripts[0].textContent ?? '')
    expect(data).toMatchObject({ '@type': 'Person', name: 'Francisco Fuentes', sameAs: expect.arrayContaining([expect.stringContaining('linkedin.com')]) })
  })
})

describe('Proyectos', () => {
  it('lista los diez proyectos con categoría y deja los filtros ocultos hasta que haya JavaScript', async () => {
    const { doc } = await render(Projects, { url: '/proyectos' })
    const entries = [...doc.querySelectorAll<HTMLElement>('[data-project]')]
    expect(entries).toHaveLength(cases.length)
    expect(entries.filter((entry) => entry.dataset.category === 'laboral')).toHaveLength(3)
    expect(doc.querySelector('[data-filters]')?.hasAttribute('hidden')).toBe(true)
    expect(doc.querySelectorAll('[data-group]:not([hidden])')).toHaveLength(2)
    expect(doc.querySelector('.main-nav [aria-current="page"]')?.textContent).toBe('Proyectos')
  })

  it('usa la misma entrada que Inicio: título del caso y miniatura como origen de la transición', async () => {
    const { doc } = await render(Projects, { url: '/proyectos' })
    const entries = [...doc.querySelectorAll<HTMLElement>('[data-project]')]
    const ordered = [...cases.filter((item) => item.category === 'laboral'), ...cases.filter((item) => item.category !== 'laboral')]
    expect(entries.map((entry) => entry.querySelector('h3')?.textContent)).toEqual(ordered.map((item) => item.question))
    for (const entry of entries) {
      expect(entry.hasAttribute('data-vitral-source')).toBe(true)
      expect(entry.querySelector('[data-vitral-thumb]')?.getAttribute('alt')).toBe('')
    }
    expectUniqueTransitionNames(doc)
  })

  it('da a cada caso su propio ventanal (SPEC-005 R2)', async () => {
    const { doc } = await render(Projects, { url: '/proyectos' })
    for (const thumb of doc.querySelectorAll('[data-project] [data-vitral-thumb]')) expect([thumb.getAttribute('width'), thumb.getAttribute('height')]).toEqual(['147', '220'])
    expect(new Set(cases.map((item) => item.art)).size).toBe(cases.length)
  })

  it('separa el trabajo de día y lo propio de noche (SPEC-006 R3)', async () => {
    const { doc } = await render(Projects, { url: '/proyectos' })
    const groups = [...doc.querySelectorAll<HTMLElement>('[data-group]')]
    expect(groups.map((group) => group.querySelector('h2')?.textContent)).toEqual(['Experiencia profesional', 'Proyectos propios'])
    const categories = groups.map((group) => [...group.querySelectorAll<HTMLElement>('[data-project]')].map((entry) => entry.dataset.category))
    expect(categories[0]).toEqual(['laboral', 'laboral', 'laboral'])
    expect(categories[1]).toHaveLength(7)
    expect(categories[1]).not.toContain('laboral')
    expect(groups[0].querySelectorAll('.card--dia')).toHaveLength(3)
    expect(groups[1].querySelectorAll('.card--noche')).toHaveLength(7)
    // Solo el ventanal de la página: la vista previa en columna fija se retiró.
    expect(doc.querySelectorAll('[data-vitral] .art')).toHaveLength(1)
  })

  it('no tiene violaciones de accesibilidad automatizables', async () => {
    await expectAccessible((await render(Projects, { url: '/proyectos' })).dom)
  })
})

describe('Casos', () => {
  it('muestra un caso personal con regreso a Proyectos y su vitral', async () => {
    const item = findCase('lumoria')
    const { dom, doc } = await render(ProjectCase, { props: { item }, url: '/proyectos/lumoria' })
    expect(doc.querySelector('h1')?.textContent).toBe(item.question)
    expect(doc.querySelector('.paper-top a')?.textContent).toContain('Proyectos')
    expect(doc.querySelector('[data-vitral] .art.active')?.getAttribute('data-art')).toBe('lumoria')
    expect(doc.querySelectorAll('.note-row')).toHaveLength(item.sections.length)
    // El título comparte nombre de transición con su entrada en las listas.
    expect(doc.querySelector('h1')?.style.getPropertyValue('view-transition-name')).toBe('titulo-lumoria')
    expect(doc.querySelector('[data-vitral]')?.getAttribute('data-case')).toBe('lumoria')
    const caseNav = doc.querySelector('nav.case-nav')
    expect(caseNav?.getAttribute('aria-label')).toBe('Otros casos de Proyectos')
    expect(caseNav?.querySelector('a[rel="next"]')?.getAttribute('href')).toBe('/proyectos/flix-finder/')
    expect(caseNav?.querySelector('a[rel="prev"]')).toBeNull()
    expectUniqueTransitionNames(doc)
    await expectAccessible(dom)
  })

  it('cuenta MARCOR a grandes rasgos, con período, aportes y el flujo de bodega', async () => {
    const item = findCase('marcor')
    const { dom, doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/marcor' })
    expect([...doc.querySelectorAll('.meta dd')].slice(0, 3).map((node) => node.textContent)).toEqual(['Desarrollo Informático', 'Desde octubre de 2026', 'Experiencia actual'])
    // Base técnica como badges (SPEC-009 R3, R4): el nombre es el texto; el logo o la pieza, decorativos.
    expect([...doc.querySelectorAll('.meta .tech-name')].map((node) => node.textContent)).toEqual(item.stack)
    for (const badge of doc.querySelectorAll('.meta .tech')) expect(badge.querySelector('svg, .tech-piece')?.getAttribute('aria-hidden')).toBe('true')
    expect([...doc.querySelectorAll('.contributions li')]).toHaveLength(item.contributions?.length ?? -1)
    expect([...doc.querySelectorAll('.margin-note')].map((node) => node.textContent)).toEqual(['01 / Contexto', '02 / Bodega', '03 / Herramientas', '04 / En construcción'])
    expect([...doc.querySelectorAll('.steps li strong')].map((node) => node.textContent)).toEqual(['Oficina Técnica', 'Adquisiciones', 'Bodega Central', 'Bodega de Obra'])
    expect(doc.querySelector('a[rel="next"]')?.getAttribute('href')).toBe('/trayectoria/modernizacion-documental/')
    expect(doc.querySelector('[data-vitral]')?.classList.contains('vitral--ventanal')).toBe(true)
    expect(doc.querySelector('[data-vitral] .art.active')?.classList.contains('art--roseton')).toBe(false)
    expect(doc.querySelector('.flow')?.tagName).toBe('OL')
    await expectAccessible(dom)
  })

  it('abre el caso con su título y deja la ficha antes de la hoja (SPEC-006 R5)', async () => {
    const item = findCase('marcor')
    const { doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/marcor' })
    const h1 = doc.querySelector('h1')
    expect(h1?.closest('.opening')).not.toBeNull()
    expect(h1?.closest('.paper')).toBeNull()
    const file = doc.querySelector('.case-file')
    const sheet = doc.querySelector('.paper')
    expect(file?.querySelector('h2')?.textContent).toBe('Ficha')
    expect(file && sheet && file.compareDocumentPosition(sheet) & 4).toBeTruthy()
    expectUniqueTransitionNames(doc)
  })

  it('resume el resultado de cada trabajo de West con texto, después de lo que hice (SPEC-006 R10, SPEC-008 R3)', async () => {
    const item = findCase('west')
    const { doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/west' })
    const outcomes = [...doc.querySelectorAll('.outcome')].map((node) => [node.querySelector('strong')?.textContent, node.querySelector('.outcome-label')?.textContent])
    expect(outcomes).toEqual([['MRP', 'Adoptado por el cliente'], ['Simulación', 'No llegó a entregarse'], ['Rutas', 'Prototipo en pausa, con resultados teóricos']])
    expect(doc.querySelectorAll('.outcome--adopted, .outcome--stopped, .outcome--pending')).toHaveLength(3)
    const contributions = doc.querySelector('.contributions')
    const summary = doc.querySelector('.outcomes')
    expect(contributions && summary && contributions.compareDocumentPosition(summary) & 4).toBeTruthy()
  })

  it('no muestra resultado por trabajo en un caso de un solo trabajo', async () => {
    const item = findCase('marcor')
    const { doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/marcor' })
    expect(doc.querySelector('.outcomes')).toBeNull()
  })

  it('cuenta West desde el problema, con el flujo del MRP y su período (SPEC-008 R1, R2, R4)', async () => {
    const item = findCase('west')
    const { dom, doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/west' })
    expect([...doc.querySelectorAll('.margin-note')].map((node) => node.textContent)).toEqual(['01 / El problema', '02 / MRP · adoptado', '03 / Simulación · no entregada', '04 / Rutas · prototipo', '05 / Mirada de hoy'])
    expect([...doc.querySelectorAll('.flow li strong')].map((node) => node.textContent)).toEqual(['Recetas', 'Árbol de composición', 'MRP', 'Inventario'])
    expect(doc.querySelector('.meta')?.textContent).toContain('De diciembre de 2022 a noviembre de 2025')
    expect(doc.querySelector('a[rel="prev"]')?.getAttribute('href')).toBe('/trayectoria/modernizacion-documental/')
    expect(doc.querySelector('a[rel="next"]')).toBeNull()
    await expectAccessible(dom)
  })

  it('cuenta CyD con su período, lo que hice y el flujo de la migración (SPEC-008 R1, R2)', async () => {
    const item = findCase('modernizacion-documental')
    const { doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/modernizacion-documental' })
    expect(doc.querySelector('.meta')?.textContent).toContain('De diciembre de 2025 a mayo de 2026')
    expect(doc.querySelectorAll('.contributions li').length).toBeGreaterThan(3)
    expect(doc.querySelectorAll('.flow li')).toHaveLength(4)
  })

  // Los nombres que no deben aparecer no se escriben aquí: el repositorio es público (SPEC-008).
  it('describe al cliente de West de forma genérica (SPEC-008)', async () => {
    const item = findCase('west')
    const { doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/west' })
    expect(doc.querySelector('main')?.textContent).toContain('una cervecería importante del sur de Chile')
  })

  it('muestra un caso laboral dentro de Trayectoria', async () => {
    const item = findCase('west')
    const { doc } = await render(WorkCase, { props: { item }, url: '/trayectoria/west' })
    expect(doc.querySelector('.paper-top a')?.textContent).toContain('Trayectoria')
    expect(doc.querySelector('.main-nav [aria-current="page"]')?.textContent).toBe('Trayectoria')
  })

  it('no muestra la base técnica cuando el caso no la tiene', async () => {
    const item = findCase('fichanet')
    expect(item.stack).toHaveLength(0)
    const { doc } = await render(ProjectCase, { props: { item }, url: '/proyectos/fichanet' })
    expect([...doc.querySelectorAll('.meta dt')].map((node) => node.textContent)).not.toContain('Base técnica')
  })
})

describe('Páginas de lectura', () => {
  it.each([
    ['Trayectoria', Trajectory, '/trayectoria'],
    ['Perfil', Profile, '/perfil'],
    ['Contacto', Contact, '/contacto'],
  ] as const)('%s tiene un h1, navegación activa y es accesible', async (label, page, url) => {
    const { dom, doc } = await render(page, { url })
    expect(doc.querySelectorAll('h1')).toHaveLength(1)
    expect(doc.querySelector('.main-nav [aria-current="page"]')?.textContent).toBe(label)
    expect(doc.querySelectorAll('.nav-mark')).toHaveLength(1)
    await expectAccessible(dom)
  })

  it('Trayectoria recorre del presente al pasado y fecha cada experiencia (SPEC-006 R4, SPEC-008 R1)', async () => {
    const { doc } = await render(Trajectory, { url: '/trayectoria' })
    const stops = [...doc.querySelectorAll('.timeline > .stop')]
    expect(stops.map((stop) => stop.querySelector('h2')?.textContent)).toEqual(['MARCOR', 'CyD Tecnología', 'West Ingeniería', 'Una base para seguir creciendo'])
    expect(stops.map((stop) => stop.querySelector('.stop-when strong')?.textContent ?? null)).toEqual(['Actual', null, null, null])
    expect(stops[0].querySelector('.stop-when')?.textContent).toContain('Desde octubre de 2026')
    expect(stops.slice(1, 3).map((stop) => stop.querySelector('.stop-when')?.textContent)).toEqual(['De diciembre de 2025 a mayo de 2026', 'De diciembre de 2022 a noviembre de 2025'])
    expect(stops.slice(0, 3).map((stop) => stop.querySelector('a.text-link')?.getAttribute('href'))).toEqual(['/trayectoria/marcor/', '/trayectoria/modernizacion-documental/', '/trayectoria/west/'])
    for (const stop of stops.slice(0, 3)) expect(stop.querySelector('[data-vitral-source] [data-vitral-thumb]')?.getAttribute('alt')).toBe('')
    expectUniqueTransitionNames(doc)
  })

  it('Perfil agrupa las herramientas por capa y enlaza los casos donde aparecen (SPEC-006 R9)', async () => {
    const { doc } = await render(Profile, { url: '/perfil' })
    expect([...doc.querySelectorAll('.layer h3')].map((node) => node.textContent)).toEqual(stackLayers.map((layer) => layer.name))
    const python = [...doc.querySelectorAll('.layer dl > div')].find((row) => row.querySelector('dt')?.textContent === 'Python')
    expect([...(python?.querySelectorAll('a') ?? [])].map((link) => link.getAttribute('href'))).toEqual(casesUsing('Python').map((item) => `/trayectoria/${item.slug}/`))
    expect(doc.querySelectorAll('.principles li')).toHaveLength(3)
  })

  it('la 404 no se indexa ni declara canónica (SPEC-007 R4)', async () => {
    const { doc } = await render(NotFound, { url: '/no-existe' })
    expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex')
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull()
  })

  it('la página 404 ofrece volver al inicio y a proyectos', async () => {
    const { doc } = await render(NotFound, { url: '/no-existe' })
    const links = [...doc.querySelectorAll('.paper .actions a')].map((node) => node.textContent)
    expect(links).toEqual(['Ir al inicio', 'Ver proyectos'])
  })
})
