import { cases } from './portfolio'
import { casesUsing, stackLayers } from './stack'

describe('Herramientas por capa (SPEC-006 R9)', () => {
  const classified: string[] = stackLayers.flatMap((layer) => [...layer.techs])

  it('clasifica cada tecnología de los casos en exactamente una capa', () => {
    const used = new Set(cases.flatMap((item) => item.stack))
    for (const tech of used) expect(classified.filter((candidate) => candidate === tech)).toHaveLength(1)
  })

  it('no agrega tecnologías que no figuren en un caso', () => {
    for (const tech of classified) expect(casesUsing(tech).length).toBeGreaterThan(0)
  })

  it('pone primero los casos laborales', () => {
    expect(casesUsing('TypeScript').map((item) => item.slug)).toEqual(['modernizacion-documental', 'mercadito'])
    expect(casesUsing('Python').map((item) => item.slug)).toEqual(['marcor', 'west'])
  })
})
