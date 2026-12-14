import { personJsonLd, serializeJsonLd } from './structured-data'
import { profile } from './portfolio'

describe('Datos estructurados (SPEC-007 R2)', () => {
  it('describe a Francisco con sus perfiles, formación y empleo actual', () => {
    const person = personJsonLd('https://example.test/portfolio/')
    expect(person['@type']).toBe('Person')
    expect(person.name).toBe(profile.name)
    expect(person.url).toBe('https://example.test/portfolio/')
    expect(person.sameAs).toEqual([profile.linkedin, profile.github])
    expect(person.alumniOf.name).toBe('Universidad Austral de Chile')
    expect(person.worksFor?.name).toBe('MARCOR')
    expect(person.knowsAbout).toContain('TypeScript')
  })

  it('escapa < para que el JSON no pueda cerrar el script', () => {
    const json = serializeJsonLd({ text: '</script><script>alert(1)</script>' })
    expect(json).not.toContain('<')
    expect(JSON.parse(json)).toEqual({ text: '</script><script>alert(1)</script>' })
  })
})
