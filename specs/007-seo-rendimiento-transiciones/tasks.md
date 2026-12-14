# Tareas — SPEC-007

- [x] T1 (R5) Redirecciones a `trayectoria/west`.
- [x] T2 (R1, R4) Metadatos en `BaseLayout`, `noindex` en la 404, imagen para compartir.
- [x] T3 (R2) `structured-data.ts` y JSON-LD en Inicio, con pruebas.
- [x] T4 (R3) `sitemap.ts`, endpoint `sitemap.xml` y enlace en el `<head>`, con pruebas.
- [x] T5 (R6) CSS en línea, calidad y tamaños de vitrales, altura reservada de filtros.
- [x] T6 (R7) Ficha con nombre de transición y verificación en navegador.
- [x] T7 Workflow y README; checks; Lighthouse.

## Registro

### 2026-12-14 — Implementación y verificación

**Checks.**
- `typecheck`: 0 errores.
- `lint`: limpio.
- `test`: 43 pruebas en 5 archivos.
- `build` con `BASE_PATH=/portfolio`: 16 páginas, `sitemap.xml` con 15 URL y `og-image.jpg`.
- No queda ningún `<link rel="stylesheet">`.

**Lighthouse 12.8.2 sobre el build con base.**

Antes de los cambios, todas las páginas medidas tenían 100 salvo Contacto en móvil, que tenía 99. Había CSS que bloqueaba el render (150–315 ms) y un ahorro posible de unos 177 KB en imágenes. Proyectos tenía CLS 0,016.

Después, Rendimiento, Accesibilidad, Buenas prácticas y SEO dan 100 en Inicio, Proyectos, MARCOR, Perfil y Contacto, en móvil y escritorio:

| Página | Métricas |
| --- | --- |
| Inicio | Móvil: LCP 1,7 s, CLS 0. Una corrida dio 99 y dos repeticiones 100 (variación). |
| Proyectos | CLS 0 en móvil y 0,002 en escritorio. |
| MARCOR | LCP 1,1 s en móvil. |
| Contacto | LCP 1,2 s en móvil, 55 KB. |

**Ajustes que salieron de la medición.**
- El borde del papiro pasó de 98 KB a 23 KB (320 px), regenerado desde `figcraft/exploracion/papiro-bordes-v1.png`.
- `sizes` del vitral de lectura: 80 px. Esto llevó Contacto móvil de 99 a 100.
- Imagen para compartir: composición de 1200 × 630 en JPEG (117 KB), en vez de PNG (668 KB).

**Transiciones (R7), verificadas en Chrome con View Transitions.** Para cada navegación se registraron los grupos animados.
- De caso a caso con anterior/siguiente, y al volver con el historial: se mueven `ficha`, `papiro`, `vitral`, `nav-mark` y el título.
- Desde Proyectos, Inicio y Trayectoria, la miniatura crece hasta el vitral del caso y el título de la tarjeta pasa al `h1`. Al volver, el vitral se reduce a su miniatura.

**Defecto encontrado y corregido.** Volver de un caso dejaba el nombre `vitral` en la miniatura. Al abrir otra tarjeta, dos elementos compartían el nombre y el navegador abortaba la transición (`InvalidStateError`). `astro:before-preparation` ahora limpia esos nombres primero y, si el enlace no sale de una miniatura, devuelve el nombre al vitral de la página. Se verificó la secuencia tarjeta → volver → otra tarjeta → navegación principal.

**Movimiento reducido.** `global.css` anula las animaciones de `::view-transition-*` con `prefers-reduced-motion: reduce`. Se revisó en el código, no emulando la preferencia en el navegador.

**Diferencia respecto del plan: URL con barra final.** Los enlaces internos apuntaban a `/portfolio/trayectoria`, mientras la canónica y el sitemap usan `/portfolio/trayectoria/`. GitHub Pages responde con un 301 a la versión sin barra.
- `href()` ahora agrega la barra a las páginas y deja los archivos (`favicon.svg`, `sitemap.xml`) sin cambios.
- Las redirecciones también apuntan a la URL con barra.
- Una prueba exige que todo enlace interno de Inicio termine en `/`.

**Search Console.** Francisco inició el registro y entregó el archivo de verificación. Quedó en `public/googled2a02cfc792ae8ad.html`, copiado sin cambios, y el workflow de despliegue exige que exista. Ese archivo no es un secreto: Google lo publica por diseño en el sitio que se verifica.

**Pendiente, a cargo de Francisco (fuera de alcance).**
- Publicar el sitio y pulsar «Verificar» en Search Console. Después, enviar el sitemap (ver README).
- Dominio propio, opcional.
