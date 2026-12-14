# Plan — SPEC-007

## Decisiones

### 1. Metadatos (R1, R4)

- `BaseLayout` calcula la URL canónica y la imagen absoluta con `Astro.site` y `href()`.
- Agrega `og:url`, `og:site_name`, `og:image` (más `width`, `height` y `alt`) y las etiquetas `twitter:*`.
- La prop `index` usa una variante explícita: `'index' | 'noindex'`, por defecto `'index'`. La 404 pasa `'noindex'`.
- El slot `head` permite que una página agregue su JSON-LD.

### 2. Imagen para compartir (R1)

- `scripts/og-image.html` compone el rosetón, el nombre y el rol sobre `--canvas`.
- Se renderiza con Chrome sin interfaz a `public/og-image.png` (1200 × 630). El comando queda en el encabezado del HTML.
- Es una herramienta de autoría, como `preparar-vitral.mjs`: el resultado se versiona.

### 3. JSON-LD (R2)

`app/content/structured-data.ts` arma el `Person` a partir de:
- `profile`: nombre, cargo, LinkedIn y GitHub;
- el caso actual: `worksFor`;
- la formación de Trayectoria: `alumniOf`;
- `stackLayers`: `knowsAbout`.

`serializeJsonLd()` escapa `<` como `<` antes de insertarlo con `set:html`. El contenido es propio y estático; el escape impide cerrar el `<script>` aunque un texto futuro contenga `</script>`. Lo cubre una prueba.

### 4. Sitemap (R3)

- `app/content/sitemap.ts` define dos funciones puras:
  - `indexablePaths()`: las páginas principales más `caseHref` de cada caso;
  - `sitemapXml(urls)`: el XML del sitemap.
- `app/pages/sitemap.xml.ts` es el endpoint estático que las usa. Las URL terminan en `/`, como la canónica que genera Astro en formato `directory`.
- Robots: no se crea `robots.txt` (ver spec). `BaseLayout` enlaza el sitemap.

### 5. Redirecciones (R5)

`astro.config.mjs` apunta `planificacion-productiva-mrp` y `optimizacion-rutas` a `trayectoria/west`.

### 6. Rendimiento (R6)

- `build.inlineStylesheets: 'always'`. El CSS total es pequeño, así que inlinearlo elimina las dos peticiones bloqueantes. Con `ClientRouter`, los estilos de cada página viajan en su HTML.
- `vitralQuality` (en `vitrales.ts`) fija `quality` en 70 para todos los `<Image>` de vitrales.
- Se ajustan `widths` y `sizes` del destacado de Inicio a su medida real en móvil (96 px).
- Barra de filtros: la `.toolbar` reserva su altura (`min-height`) para que aparecer no desplace la galería.

### 7. Transiciones (R7)

- `CaseFile` toma `view-transition-name: ficha`. Entre casos se queda en su lugar; hacia otra página se desvanece con la raíz.
- Ya existen, sin cambios: `vitral`, `titulo-*`, `papiro` y `nav-mark`.
- La regla de movimiento reducido de `global.css` sigue cubriendo todos los grupos.

## Archivos

| Archivo | Cambio |
| --- | --- |
| `astro.config.mjs` | `inlineStylesheets` y redirecciones |
| `app/layouts/BaseLayout.astro` | Metadatos, `noindex`, slot `head`, enlace al sitemap |
| `app/pages/index.astro`, `app/pages/404.astro` | JSON-LD y `noindex` |
| `app/pages/sitemap.xml.ts` | Nuevo |
| `app/content/structured-data.ts`, `app/content/sitemap.ts` y sus pruebas | Nuevos |
| `app/ui/vitrales.ts` | `vitralQuality` |
| `app/ui/Vitral.astro`, `app/ui/CaseCard.astro`, `app/ui/ProjectEntry.astro`, `app/features/home/Home.astro`, `app/features/pages/Trajectory.astro` | `quality`, `widths` y `sizes` |
| `app/features/projects/ProjectsIndex.astro` | Altura reservada de la barra |
| `app/features/case/CaseFile.astro` | Nombre de transición |
| `scripts/og-image.html`, `public/og-image.png` | Nuevos |
| `.github/workflows/deploy.yml` | Valida `sitemap.xml` y `og-image.png` |
| `README.md` | Nota sobre Search Console |

## Riesgos

- **Calidad 70 en vitrales con mucho detalle.** Revisión visual a 1440 px. Si se nota, subir a 76.
- **Estilos en línea más HTML por página.** Medir el peso total con Lighthouse; el CSS es de unos 12 KB.
- **La imagen para compartir depende de Chrome local.** Es un paso de autoría, no del build. El CI solo comprueba que el archivo exista.

## Verificación

- typecheck, lint, pruebas y build, con `BASE_PATH=/portfolio` para comprobar las URL absolutas.
- Lighthouse en móvil y escritorio sobre 5 páginas.
- Grabación en un navegador real de las transiciones: miniatura a caso, vuelta, de un caso al siguiente y movimiento reducido.
