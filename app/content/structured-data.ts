// Datos estructurados de schema.org para Inicio (SPEC-007 R2). Solo reúne contenido ya revisado: no agrega datos.
import { cases, profile } from './portfolio'
import { stackLayers } from './stack'

// Misma institución que la formación de Trayectoria (app/content/pages.ts).
const university = 'Universidad Austral de Chile'

export function personJsonLd(homeUrl: string) {
  const current = cases.find((item) => item.category === 'laboral' && item.status === 'in-progress')
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: homeUrl,
    sameAs: [profile.linkedin, profile.github],
    alumniOf: { '@type': 'CollegeOrUniversity', name: university },
    ...(current && { worksFor: { '@type': 'Organization', name: current.name } }),
    knowsAbout: stackLayers.flatMap((layer) => [...layer.techs]),
  }
}

/** JSON para un <script type="application/ld+json">: `<` escapado, así ningún texto puede cerrar la etiqueta. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
