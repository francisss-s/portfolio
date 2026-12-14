// Herramientas por capa (SPEC-006 R9). Solo clasifica: toda tecnología sale de la base técnica de un caso,
// y stack.test.ts comprueba que ninguna quede fuera ni se agregue una que no figure en un caso.
import { cases, type PortfolioCase } from './portfolio'

export const stackLayers = [
  { name: 'Lenguajes', techs: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Rust'] },
  { name: 'Frontend', techs: ['Next.js', 'React', 'Astro', 'Flutter', 'jQuery', 'HTML', 'CSS'] },
  { name: 'Backend', techs: ['NestJS', 'Hono', 'Rails API', 'Jest'] },
  { name: 'Datos', techs: ['MongoDB', 'Oracle PL/SQL', 'Oracle Database', 'SQLite', 'D1'] },
  { name: 'Cloud y despliegue', techs: ['Google Cloud', 'Cloud Run Jobs', 'Cloud Tasks', 'Cloud Storage', 'AWS', 'Docker', 'GitLab CI/CD', 'Dokploy', 'Cloudflare'] },
  { name: 'Optimización y rutas', techs: ['Pyomo', 'OR-Tools', 'OSRM', 'OpenStreetMap'] },
  { name: 'IA', techs: ['Agentes de IA', 'Claude', 'Codex'] },
] as const

/** Casos cuya base técnica incluye la herramienta; primero los laborales. */
export function casesUsing(tech: string): PortfolioCase[] {
  const using = cases.filter((item) => item.stack.includes(tech))
  return [...using.filter((item) => item.category === 'laboral'), ...using.filter((item) => item.category !== 'laboral')]
}
