import { caseHref, cases, findCase, home, siblingCases } from './portfolio'

describe('contenido del portafolio', () => {
  it('usa slugs únicos', () => {
    const slugs = cases.map((item) => item.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('ubica los casos laborales en Trayectoria y el resto en Proyectos', () => {
    expect(caseHref(findCase('west'))).toBe('trayectoria/west')
    expect(caseHref(findCase('lumoria'))).toBe('proyectos/lumoria')
  })

  it('referencia solo casos existentes desde Inicio', () => {
    for (const reference of [...home.experience, ...home.stories]) expect(() => findCase(reference.case)).not.toThrow()
  })

  it('enlaza anterior y siguiente dentro de la misma sección', () => {
    expect(siblingCases(findCase('lumoria'))).toEqual({ previous: undefined, next: findCase('flix-finder') })
    expect(siblingCases(findCase('marcor'))).toEqual({ previous: undefined, next: findCase('modernizacion-documental') })
    // Mercadito es el último caso de Proyectos: no salta a Trayectoria.
    expect(siblingCases(findCase('mercadito')).next).toBeUndefined()
    expect(siblingCases(findCase('west'))).toEqual({ previous: findCase('modernizacion-documental'), next: undefined })
  })

  it('pone la experiencia actual primero en Inicio', () => {
    expect(home.experience[0]?.case).toBe('marcor')
    expect(home.facts.find((fact) => fact.label === 'Experiencia')?.lines[0]).toBe('Desarrollo Informático en MARCOR')
  })

  it('falla de forma explícita ante un caso inexistente', () => {
    expect(() => findCase('no-existe')).toThrow('Caso inexistente: no-existe')
  })
})
