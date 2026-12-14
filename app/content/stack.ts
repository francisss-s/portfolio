// Herramientas por capa (SPEC-006 R9). Solo clasifica: toda tecnología sale de la base técnica de un caso,
// y stack.test.ts comprueba que ninguna quede fuera ni se agregue una que no figure en un caso.
import { cases, type PortfolioCase } from './portfolio'

export const stackLayers = [
  { name: 'Lenguajes', techs: ['TypeScript', 'Python', 'Dart', 'Rust'] },
  { name: 'Frontend', techs: ['Next.js', 'React', 'Astro', 'Flutter'] },
  { name: 'Backend', techs: ['NestJS', 'Hono', 'Rails API'] },
  { name: 'Datos', techs: ['MongoDB', 'Oracle PL/SQL', 'SQLite', 'D1'] },
  { name: 'Cloud y despliegue', techs: ['Google Cloud', 'Dokploy', 'Cloudflare'] },
  { name: 'IA', techs: ['Agentes de IA', 'Claude', 'Codex'] },
] as const

/** Casos cuya base técnica incluye la herramienta; primero los laborales. */
export function casesUsing(tech: string): PortfolioCase[] {
  const using = cases.filter((item) => item.stack.includes(tech))
  return [...using.filter((item) => item.category === 'laboral'), ...using.filter((item) => item.category !== 'laboral')]
}
