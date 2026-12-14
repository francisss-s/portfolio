# Tareas — SPEC-003

- [x] T1 (R1) Node 26 con nvm y pnpm 11; dependencias Astro y retiro de React Router; configs y scripts.
- [x] T2 (R12) Copiar vitrales, papiro, logo y favicon a `app/assets` y `public/`.
- [x] T3 (R2, R4) Contenido tipado en `app/content/portfolio.ts` desde `contenido.json`.
- [x] T4 (R11, R13) Layout base: metadatos, skip link, cabecera con `aria-current`, pie.
- [x] T5 (R5, R9) Componente Vitral con estados portada, índice, lectura y miniatura; destello.
- [x] T6 (R4) Página de Inicio.
- [x] T7 (R7, R8) Proyectos con filtros y vista previa.
- [x] T8 (R2) Casos en `/proyectos/<slug>` y `/trayectoria/<slug>`; Trayectoria, Perfil, Contacto y 404.
- [x] T9 (R3) Redirecciones de rutas antiguas.
- [x] T10 (R6, R10) View Transitions, transferencia desde miniatura y movimiento reducido.
- [x] T11 Pruebas de render y accesibilidad; typecheck, lint, build.
- [x] T12 CI y AGENTS.md con comandos reales; README.
- [ ] T13 Revisión manual en navegador real: teclado completo, lector de pantalla, `prefers-reduced-motion` y transiciones. Hecho por captura a 390/728/1440 px; falta la revisión manual.

## Registro — 2026-12-10

- Node 26.15.0 instalado con nvm por pedido de Francisco; pnpm 11.25.0 global con npm (Node 26 no trae corepack).
- `jest-axe` reemplazado por `axe-core` directo: con la Container API el render ocurre en Node y axe corre dentro de jsdom.
- Astro no aplica `base` a destinos de `redirects`: se prefijan en `astro.config.mjs`.
- `Astro.site` no existe en la Container API: la URL canónica cae en la URL de la petición.
- Verificado: typecheck (0 errores), lint, 16 pruebas, build con y sin `BASE_PATH`, validación del artefacto, capturas a 390/728/1440 px.
- Diferencia con la spec: el texto de los casos se traspasó tal cual; la reescritura con tono de logro sigue pendiente de Francisco (SPEC-002).

## Registro — Coherencia visual (2026-12-10)

Francisco reportó entradas desalineadas en Inicio y Proyectos y falta de coherencia entre páginas. Correcciones:

- Una sola entrada de proyecto (`app/ui/ProjectEntry.astro`) para Inicio y Proyectos: contexto, título, resumen, stack y «Leer el caso»; toda la entrada es área táctil. Se eliminaron los desplazamientos escalonados (`margin-top: 96px`, `width: 88%`).
- Un proyecto se nombra igual en todo el sitio: Inicio usa el título y el resumen del caso (`home.stories` solo referencia slugs). El titular de la sección pasa a «Lo que construyo por mi cuenta».
- Cada miniatura de Proyectos también es origen de la transición del vitral hacia el caso (R6), igual que en Inicio.
- El vitral queda siempre a la derecha: Inicio, Proyectos y páginas de lectura comparten la columna `--art-column` (reemplaza `--gutter-wide`). El vitral de Proyectos y el de lectura tienen el mismo tamaño, así que no salta entre esas páginas.
- Un solo margen izquierdo (`--gutter`) alineado con el logo en todas las páginas.
- Vocabulario: «·» separa nombre y estado; «/» queda para numerar capítulos. «Relato» pasa a «caso» en controles y etiquetas.
- Verificado: typecheck, lint, 18 pruebas (nuevas: mismo título en Inicio, Proyectos y caso; miniaturas como origen de transición), build con y sin `BASE_PATH`, capturas a 1754 y 390 px.
