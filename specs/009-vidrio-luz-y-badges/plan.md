# Plan — SPEC-009

## Fondo (R1, R2)

- `BaseLayout` agrega un elemento `.ambient` con `aria-hidden`, fijo detrás del contenido (`position: fixed; z-index: -1; pointer-events: none`). Contiene tres manchas, cada una con un `radial-gradient` de un token: `--glow-day`, `--glow-night` y un tono oro nuevo, `--glow-gold`.
- Cada mancha anima solo `transform` (traslación y escala) en ciclos largos y desfasados, de 40 a 70 s, con `alternate`. Animar un degradado, en cambio, obliga a repintar.
- El `body` deja de pintar `--canvas`; el color de fondo queda en `html`, para que la luz se vea entre ambos.
- `prefers-reduced-motion: reduce` detiene la animación (`animation: none`) y deja las manchas en reposo.

## Badges (R3, R4, R5)

- **Dependencia de desarrollo:** `simple-icons` 16.x.
  - **Propósito:** los SVG de logos de tecnologías.
  - **Licencia:** CC0.
  - **Mantenimiento:** proyecto activo, con publicaciones mensuales.
  - Solo se usa al construir, en el frontmatter de Astro: el HTML trae el `<path>` incrustado y no hay JavaScript de cliente.
- **`app/ui/tech-icons.ts`** asocia cada nombre de tecnología a su icono, o a `null` cuando no hay logo disponible:
  - Oracle, AWS, Dokploy, Codex, Pyomo, OR-Tools, OSRM y Agentes de IA no tienen logo.
  - Las tecnologías de Google Cloud usan el logo de Google Cloud.
  - Rails API usa el de Ruby on Rails; D1, el de Cloudflare.
- **`app/ui/TechBadge.astro`** dibuja el SVG `aria-hidden` (o la marca de pieza) junto al nombre. `StackList.astro` reemplaza las listas `.stack-list` de `CaseCard`, `ProjectEntry`, `Trajectory` y `Home`. La ficha (`CaseFile`) y las capas de Perfil usan `TechBadge`.
- **Prueba:** toda tecnología de `stack.ts` tiene una entrada explícita en el mapa, sea un icono o `null`. Así, sumar una tecnología obliga a decidir su icono.

## Vitrales (R6–R9)

- **`scripts/vitral-marco.mjs`** genera por código el SVG del marco y la máscara de las aberturas de vidrio:
  - **Rosetón:** anillo, 8 lóbulos iguales y un círculo central.
  - **Ventanal:** arco apuntado, 3 luces iguales y un óculo.
  - La simetría queda garantizada por construcción: cada lóbulo es el mismo trazado rotado, y cada luz, el mismo trazado trasladado.
- **Escenas:** se regeneran con generación de imágenes (Codex, como en SPEC-005), con un prompt de vidrio emplomado plano, frontal y sin degradados, encuadrado según la máscara.
- **`scripts/vidrio-por-piezas.mjs`**, con `sharp`, ya instalado:
  1. Cuantiza la escena a una paleta corta (k-means).
  2. Fusiona las regiones pequeñas con un filtro de moda.
  3. Traza plomo oscuro en los bordes entre colores.
  4. Agrega una textura de vidrio uniforme por pieza.
  5. Recorta con la máscara y superpone el marco SVG rasterizado.
  6. Exporta WebP transparente con el mismo nombre que el actual, así que `vitrales.ts` no cambia.
- **Piloto:** `roseton-inicio` y `ventanal-marcor`. Los originales quedan en `figcraft/` (ignorado por Git) para comparar.

## Riesgos

- **Luz que tapa texto:** la luz detrás de los papiros y del texto podría bajar el contraste. Se mitiga con opacidades bajas (≤ .16) y revisando el contraste en capturas.
- **Cuantización:** una cuantización muy agresiva deja las escenas ilegibles a 96 px. Se ajusta el número de colores y el tamaño mínimo de pieza en el piloto.
- **Peso de los logos:** algunos SVG son pesados. Se miden los bytes del HTML antes y después.

## Verificación

- typecheck, lint, pruebas (mapa de iconos, badges con nombre accesible) y build.
- Capturas de Inicio, Proyectos, un caso y Perfil.
- Movimiento reducido, emulado en el navegador.
- Lighthouse en Inicio y en un caso.
