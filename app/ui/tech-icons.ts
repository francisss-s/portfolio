// Logos de tecnologías para los badges (SPEC-009 R3, R5). Se leen al construir: el HTML lleva el trazado y no hay JS de cliente.
// Cada tecnología del sitio tiene una entrada explícita; `null` significa que no existe un logo en Simple Icons
// y el badge usa la marca de pieza de vidrio del sitio. Nunca se dibuja un logo aproximado.
import {
  siAstro,
  siClaude,
  siCloudflare,
  siCss,
  siDart,
  siDocker,
  siFlutter,
  siGitlab,
  siGooglecloud,
  siGooglecloudstorage,
  siHono,
  siHtml5,
  siJavascript,
  siJest,
  siJquery,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siOpenstreetmap,
  siPython,
  siReact,
  siRubyonrails,
  siRust,
  siSqlite,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

const icons: Readonly<Record<string, SimpleIcon | null>> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  Dart: siDart,
  Rust: siRust,
  'Next.js': siNextdotjs,
  React: siReact,
  Astro: siAstro,
  Flutter: siFlutter,
  jQuery: siJquery,
  HTML: siHtml5,
  CSS: siCss,
  NestJS: siNestjs,
  Hono: siHono,
  'Rails API': siRubyonrails,
  Jest: siJest,
  MongoDB: siMongodb,
  'Oracle PL/SQL': null,
  'Oracle Database': null,
  SQLite: siSqlite,
  D1: siCloudflare,
  'Google Cloud': siGooglecloud,
  'Cloud Run Jobs': siGooglecloud,
  'Cloud Tasks': siGooglecloud,
  'Cloud Storage': siGooglecloudstorage,
  AWS: null,
  Docker: siDocker,
  'GitLab CI/CD': siGitlab,
  Dokploy: null,
  Cloudflare: siCloudflare,
  Pyomo: null,
  'OR-Tools': null,
  OSRM: null,
  OpenStreetMap: siOpenstreetmap,
  'Agentes de IA': null,
  Claude: siClaude,
  Codex: null,
}

/**
 * Trazado SVG (viewBox 0 0 24 24) del logo de la tecnología, o `undefined` si se dibuja la marca de pieza.
 * Una tecnología sin decisión detiene el build: sumar una al sitio obliga a decidir su icono aquí.
 */
export function techIconPath(tech: string): string | undefined {
  if (!Object.hasOwn(icons, tech)) throw new Error(`Tecnología sin decisión de icono en tech-icons.ts: ${tech}`)
  return icons[tech]?.path
}
