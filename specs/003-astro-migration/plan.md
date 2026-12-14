# Plan técnico — SPEC-003 Migración a Astro

**Estado:** Approved (2026-12-10, con la spec)

## Decisiones

- **Astro 7, salida estática.** `output: 'static'`, `srcDir: './app'` para conservar la estructura de AGENTS.md (`app/pages`, `app/features`, `app/ui`, `app/content`, `app/design-system`). `base` desde `BASE_PATH`, igual que hoy con GitHub Pages; `trailingSlash: 'ignore'`.
- **Sin React.** El sitio es contenido estático con islas mínimas de JavaScript plano (`<script>` de Astro, empaquetado y diferido). Se eliminan `react`, `react-dom`, `react-router`, `@react-router/*`, Testing Library de React y plugins de ESLint para React.
- **View Transitions** con `<ClientRouter />` de Astro. El vitral principal usa `transition:name="vitral"`. Para que una miniatura de Inicio crezca hasta el caso, un script en `astro:before-preparation` transfiere el nombre `vitral` a la miniatura señalada. Los scripts se inicializan en `astro:page-load`. Astro desactiva las animaciones con `prefers-reduced-motion`; además se anula `::view-transition-*` en CSS.
- **Contenido tipado** en `app/content/portfolio.ts` (perfil, inicio, casos), traspasado desde `figcraft/primera-version/contenido.json`. Los casos se generan con `getStaticPaths`.
- **Imágenes** en `app/assets/` (copias de las elegidas en `figcraft/exploracion/`), servidas con `astro:assets` (`<Image>`, WebP, anchos 640/320). `sharp` es la dependencia de procesamiento de imágenes que Astro requiere en build; se habilita su build en `pnpm-workspace.yaml`.
- **Estilos:** tokens en `app/design-system/tokens.css` (paleta Tinta cálida del prototipo), estilos globales en `global.css` y estilos con alcance por componente (`<style>` de Astro, equivalente a CSS Modules). Sin fuentes web: Georgia y Arial del prototipo.
- **Redirecciones** con `redirects` de Astro (página con meta refresh y `rel=canonical`, válida en Pages).
- **Calidad:** `astro check` para typecheck, ESLint con `eslint-plugin-astro` y `typescript-eslint`, Vitest con la Container API de Astro y `jest-axe` sobre el HTML renderizado.
- **Runtime:** Node 26 (`engines >=26.3.0 <27`, requerido además por `eslint-plugin-astro`), `@types/node` 26. CI usa `node@26.15.0`.

## Dependencias

| Paquete | Tipo | Motivo |
| --- | --- | --- |
| `astro` | producción | framework de la migración aprobada |
| `sharp` | producción (build) | optimización de imágenes de `astro:assets` |
| `@astrojs/check` | desarrollo | typecheck de `.astro` |
| `eslint-plugin-astro` | desarrollo | lint de `.astro` |

## Archivos

- `astro.config.mjs`, `package.json`, `pnpm-workspace.yaml`, `tsconfig.json`, `eslint.config.js`, `vitest.config.ts`.
- `app/layouts/BaseLayout.astro`: documento, metadatos, skip link, cabecera, pie, ClientRouter, destello y transferencia del vitral.
- `app/ui/Vitral.astro`, `app/ui/Papyrus.astro`: ventana de vitral y hoja de papiro.
- `app/features/home/*`, `app/features/projects/*`, `app/features/case/*`: secciones de cada página.
- `app/pages/*.astro`, `app/pages/proyectos/[slug].astro`, `app/pages/trayectoria/[slug].astro`, `app/pages/404.astro`.
- `.github/workflows/deploy.yml`, `typescript-7.yml`: Node 26, `dist/`, rutas nuevas.
- Se eliminan `app/root.tsx`, `app/routes.ts`, `app/routes/`, `app/features/portfolio-home/`, `react-router.config.ts`, `vite.config.ts`, `app/types/`.

## Riesgos

- **View Transitions entre documentos con distinto layout del vitral:** el navegador interpola la caja; si el tamaño cambia mucho, la imagen puede deformarse. Mitigación: misma relación de aspecto cuadrada en todos los estados.
- **Peso de imágenes:** siete vitrales en Proyectos para la vista previa. Mitigación: WebP 640 px, `loading="lazy"` salvo el visible, `decoding="async"`.
- **Pages y `base`:** enlaces internos con `import.meta.env.BASE_URL` mediante un helper `href()`.
- **Node 26 en Dependabot/CI:** se actualizan los workflows y la guía.

## Verificación

- `pnpm run typecheck`, `pnpm run lint`, `pnpm run test`, `pnpm run build`.
- Pruebas de render: Inicio con ficha y orden de secciones; Proyectos con 10 relatos y filtros; caso con encabezado y regreso; 404; axe sin violaciones.
- Revisión en navegador a 390, 728 y 1440 px; teclado; `prefers-reduced-motion`.
