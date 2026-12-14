import { cases } from '../content/portfolio'
import { stackLayers } from '../content/stack'
import { techIconPath } from './tech-icons'

describe('Iconos de tecnologías (SPEC-009 R3)', () => {
  it('tiene una decisión de icono para cada tecnología del sitio', () => {
    const techs = new Set([...stackLayers.flatMap((layer) => [...layer.techs]), ...cases.flatMap((item) => item.stack)])
    for (const tech of techs) expect(() => techIconPath(tech)).not.toThrow()
  })

  it('usa el logo cuando existe y la marca de pieza cuando no', () => {
    expect(techIconPath('TypeScript')).toMatch(/^M/)
    expect(techIconPath('Oracle PL/SQL')).toBeUndefined()
  })

  it('detiene el build ante una tecnología sin decisión', () => {
    expect(() => techIconPath('Tecnología nueva')).toThrow(/sin decisión de icono/)
  })
})
