# Plan — SPEC-004

## Decisiones

- **Modelo de casos.** `PortfolioCase` suma dos campos opcionales:
  - `contributions?: string[]` (R3);
  - `label?` en cada sección (R4).

  `siblingCases(item)` es una función pura en `app/content/portfolio.ts` que devuelve el caso anterior y el siguiente dentro de la misma sección; la sección se define por `caseHref`.
- **MARCOR.** Va primero entre los casos laborales del arreglo, así que las listas lo muestran antes que CyD. En Inicio, la experiencia queda en tres columnas desde 1200 px y en una columna por debajo, para evitar una fila con un huérfano.
- **Transiciones sin dependencias.** Se usa `view-transition-name` en línea, con nombres únicos por página:
  - `titulo-<slug>` en el título de la entrada y en el `h1` del caso;
  - `papiro` en la hoja;
  - `nav-mark` en un elemento dentro del enlace actual.

  No se usa `transition:name={undefined}`, porque Astro genera un nombre automático.
- **Vuelta a la miniatura.** En `astro:before-swap`, si la página actual es un caso (`data-case` en el vitral), el script busca en `newDocument` la miniatura con el mismo `data-case`. Si la encuentra, le pasa el nombre `vitral` y se lo quita al vitral principal del documento nuevo.
- **Aparición al hacer scroll.** `animation-timeline: view()` dentro de `@supports` y `prefers-reduced-motion: no-preference`. Sin JavaScript.

## Archivos

| Área | Archivos |
| --- | --- |
| Contenido | `app/content/portfolio.ts` (MARCOR, campos nuevos, `siblingCases`, ficha y presentación) y `app/content/pages.ts` (Trayectoria) |
| Componentes de interfaz | `app/ui/ProjectEntry.astro` (nombre de transición, aparición), `app/ui/Papyrus.astro` (papiro) y `app/ui/paper.css` (lista de aportes, nav de casos) |
| Caso | `app/features/case/CaseArticle.astro` |
| Inicio, Proyectos y Trayectoria | `app/features/home/Home.astro`, `app/features/projects/ProjectsIndex.astro` y `app/features/pages/Trajectory.astro` |
| Layout | `app/layouts/BaseLayout.astro` (marca del menú, vuelta a la miniatura) y `app/ui/Vitral.astro` (`data-case`) |
| Pruebas y CI | `app/content/portfolio.test.ts`, `app/test/pages.test.ts` y la lista de páginas de `.github/workflows/deploy.yml` |

## Riesgos

- **Miniatura sin cargar al volver.** La miniatura usa carga diferida y puede no estar decodificada. El script cambia `loading` a `eager` antes del intercambio; si aun así no está lista, la transición cae al fundido normal.
- **Choque de nombres de transición.** Dos nombres iguales en una misma página anulan la transición. Una prueba comprueba que los nombres sean únicos en cada página.

## Verificación

- typecheck, lint y pruebas, incluidas las nuevas de contenido, de navegación anterior/siguiente y de nombres únicos.
- build con y sin `BASE_PATH`.
- Capturas a escritorio y móvil.
- Revisión manual de las transiciones (T13 de SPEC-003).
