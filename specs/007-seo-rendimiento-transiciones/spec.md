# SPEC-007 — SEO, rendimiento y transiciones

**Estado:** Approved
**Aprobación:** 2026-12-14. Francisco dejó la composición de SPEC-006 como v1 y pidió «incluir view transitions y mejorar el SEO si hace falta, también el Lighthouse de la página».
**Relación:** cierra la publicación de la v1. Revisa las transiciones de SPEC-004 sobre la composición de SPEC-006.

## Diagnóstico

Medición del 2026-12-14 con Lighthouse 12.8, sobre el build local.

**Lighthouse**

- Rendimiento, accesibilidad, buenas prácticas y SEO dan 100 en las 9 páginas medidas, en móvil y en escritorio. La excepción es Contacto: 99 en rendimiento.
- Mejoras posibles que señala la herramienta:
  - Dos hojas CSS bloquean el primer pintado (entre 150 y 315 ms en móvil).
  - Algunos vitrales podrían pesar menos con más compresión. La mayor diferencia está en el rosetón de Inicio y el ventanal de MARCOR: unos 140 KB.
  - La barra de filtros de Proyectos aparece con JavaScript y desplaza la galería (CLS 0,016).

**Lo que Lighthouse no mide**

- Al compartir un enlace en LinkedIn o en un mensaje no aparece imagen: falta `og:image`. Tampoco hay `og:url`, `og:site_name` ni tarjeta de Twitter/X.
- No hay datos estructurados: un buscador no sabe que la página describe a una persona, con su cargo, formación y perfiles.
- No hay sitemap.
- El sitio vive bajo `/portfolio/`, así que un `robots.txt` propio no se leería: los buscadores solo lo buscan en la raíz del dominio.
- La 404 se puede indexar.

**Fallo encontrado**

Dos redirecciones de URLs antiguas apuntan a casos que ya no existen: `trayectoria/planificacion-west` y la del prototipo de rutas, que se unieron en `trayectoria/west` (SPEC-005 R4d).

## Requisitos

- **R1. Vista previa al compartir.** Todas las páginas declaran:
  - `og:url`, `og:site_name`, `og:image` (1200 × 630) con su `og:image:alt`;
  - `twitter:card` de tipo `summary_large_image`.

  La imagen es una composición original: el rosetón de Inicio, el nombre y el rol. No usa fotografías.
- **R2. Datos estructurados.** Inicio publica un `Person` de schema.org con:
  - nombre, cargo y URL;
  - perfiles (`sameAs`: LinkedIn y GitHub);
  - formación (`alumniOf`) y empleo actual (`worksFor`);
  - temas (`knowsAbout`), derivados de las herramientas por capa (SPEC-006 R9).

  Todo dato sale del contenido ya revisado.
- **R3. Sitemap.**
  - `sitemap.xml` lista las páginas indexables: Inicio, Proyectos, Trayectoria, Perfil, Contacto y los 10 casos. Excluye la 404 y las redirecciones.
  - Las URL coinciden con la canónica de cada página.
  - Cada página lo enlaza con `<link rel="sitemap">`.
- **R4. 404 sin indexar.** La 404 lleva `noindex`.
- **R5. Redirecciones vigentes.** Toda redirección apunta a una página que existe.
- **R6. Rendimiento.**
  - Sin hojas de estilo que bloqueen el render: el CSS va en línea.
  - Vitrales con compresión ajustada y tamaños acordes a su medida en pantalla.
  - Sin desplazamiento al aparecer los filtros.
  - Lighthouse se mantiene en 100 en las cuatro categorías, en móvil y en escritorio.
- **R7. Transiciones.**
  - Se conserva la continuidad del ventanal entre páginas: de la miniatura al caso y de vuelta, desde Inicio, Proyectos y Trayectoria.
  - Se conserva la del título y la hoja.
  - Al pasar de un caso a otro, la ficha se queda en su lugar.
  - Con movimiento reducido no hay animación.

## Escenarios de aceptación

1. El HTML de cualquier página tiene `og:image` absoluto, que existe en el build y mide 1200 × 630, más `twitter:card` y `og:url` igual a la canónica.
2. El JSON-LD de Inicio se interpreta como JSON válido. Contiene `@type: Person` y los perfiles de LinkedIn y GitHub, y no contiene `</script>` sin escapar.
3. `sitemap.xml` contiene 15 URL absolutas que respetan el `base` y no incluye la 404.
4. La 404 tiene `<meta name="robots" content="noindex">`.
5. Cada redirección del build lleva a un HTML existente.
6. Lighthouse marca 100 en las cuatro categorías en Inicio, Proyectos, un caso, Perfil y Contacto, en móvil y en escritorio. El informe no muestra hojas que bloqueen el render.
7. En un navegador con View Transitions, la miniatura crece hasta el ventanal del caso y vuelve. De un caso al siguiente, la ficha no salta.

## Restricciones

- Sin dependencias nuevas: el sitemap se genera con un endpoint estático propio.
- Sin datos nuevos de Francisco: las fechas de CyD y West siguen pendientes (SPEC-006).
- La imagen para compartir es un recurso generado y versionado en `public/`. Su receta queda en `scripts/`.

## Fuera de alcance (acciones de Francisco)

- Registrar el sitio en Google Search Console y enviar el sitemap. Requiere su cuenta.
- Un dominio propio. Permitiría tener un `robots.txt` y URLs más cortas.

## Registro

- 2026-12-14: aprobada.
