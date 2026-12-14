# Plan — SPEC-006

## Decisiones

### 1. Piezas nuevas

**En `app/ui`** (se reutilizan en más de una página):
- `PageOpening.astro`: la apertura de capítulo (R1), con `eyebrow`, `h1` en slot, bajada y un `Vitral` de variante `opening`. Acepta `caseSlug` para que la transición del caso siga funcionando.
- `CaseCard.astro`: la tarjeta-ventana (R3, R2). Lleva la luz `dia` o `noche` según la categoría del caso. Es origen de la transición (`data-vitral-source`, `data-case` y `data-vitral-thumb`). Su título tiene el `view-transition-name` del caso.

**En `app/features/case`:**
- `CaseFile.astro`: la ficha (R5).
- `ProcessFlow.astro`: el flujo en pasos (R8).
- `OutcomeSummary.astro`: el estado por trabajo (R10).

**En `app/features/pages`:**
- `StackLayers.astro`: las herramientas por capa (R9).

### 2. Variantes de `Vitral`

- **`cover`:** Inicio, sin cambios.
- **`opening`** (nueva): un ventanal de 220 px de ancho en escritorio y 96 px en móvil, sin `sticky`.
- **`reading`:** solo Contacto y 404, sin cambios.
- **`index` y `previews`:** se eliminan junto con el script de vista previa de Proyectos (R3).

### 3. Datos

**`portfolio.ts`**
- `CaseSection.outcome?: { label: string; tone: 'adopted' | 'stopped' | 'pending' }` para West (R10). Las etiquetas al margen no cambian.
- `home.experience` sigue igual. La entrada destacada se deriva del primer elemento, y sus roles salen de `steps` del caso MARCOR (R8, un solo dato).

**`pages.ts`**
- `trajectory.rows` pasa a `stops` (empresa, cargo, `current`, caso y textos) y a `education` aparte. El período se lee del caso (`PortfolioCase.period`), así que no se duplica.
- `profilePage.notes` se separa en `principles` (3) e `inspiration`.

**`app/content/stack.ts`** (nuevo)
- Declara las capas con sus tecnologías.
- `casesUsing(tech)` deriva de `cases` los casos que la usan.
- Una prueba garantiza que la clasificación y los casos coinciden en ambos sentidos (R9).

### 4. Luz de día y de noche

Tokens nuevos en `tokens.css`:

| Token | Uso |
| --- | --- |
| `--night` (#191d2c) | Fondo de la banda y de las tarjetas de noche |
| `--glow-day` | Luz cálida que cae desde el ventanal |
| `--glow-night` | Luz azul que cae desde el ventanal |

- El texto sobre `--night` usa `--ink` y `--muted-ink`. Su contraste se calcula y se deja en el comentario del token.
- Las luces son gradientes radiales sutiles, sin animación.

### 5. Filtros por grupo

- El script de Proyectos conserva el filtrado.
- Además oculta cada `[data-group]` que se quede sin entradas visibles (R3).
- Sin JavaScript, los dos grupos se ven completos y los filtros siguen ocultos.

### 6. Transiciones

El script del layout busca `[data-vitral-source][data-case] [data-vitral-thumb]`. `CaseCard` y las paradas de Trayectoria cumplen ese contrato, así que no cambia.

Para que los nombres no se repitan, el `view-transition-name` del título solo existe en las tarjetas que muestran la misma pregunta que el caso:
- Proyectos y los destacados de Inicio lo llevan.
- Trayectoria y las experiencias de Inicio usan otros textos, así que no lo llevan.

## Archivos

| Archivo | Cambio |
| --- | --- |
| `app/ui/Vitral.astro` | Variante `opening`; se retiran `index` y `previews` |
| `app/ui/PageOpening.astro`, `app/ui/CaseCard.astro` | Nuevos |
| `app/ui/ReadingLayout.astro` | Solo para Contacto y 404 |
| `app/features/home/Home.astro` | Destacado de MARCOR, secundarias, banda de noche y ventanas pequeñas |
| `app/features/projects/ProjectsIndex.astro` | Galería en dos grupos y script de filtros por grupo |
| `app/features/pages/Trajectory.astro` | Línea de tiempo |
| `app/features/pages/Profile.astro` | Composición editorial y `StackLayers` |
| `app/features/case/CaseArticle.astro` | Apertura, ficha, hoja, flujo y estado por trabajo |
| `app/ui/paper.css` | Estilos del flujo y del resumen de estado; se retira `.steps` como lista simple |
| `app/content/*` | Lo descrito en §3 |
| `app/design-system/tokens.css` | Tokens de §4 |
| `app/test/pages.test.ts`, `app/content/stack.test.ts` | Pruebas |

## Riesgos

- **Altura de la apertura en laptops.**
  - Riesgo: un ventanal de 220 × 330 px empuja el contenido hacia abajo.
  - Mitigación: verificar a 1280 × 800 que en Proyectos el título y el comienzo de la galería quedan en la primera pantalla.
- **Ficha fija más alta que la pantalla.**
  - Riesgo: la ficha deja de ser legible si no cabe.
  - Mitigación: es corta (4 datos y un enlace) y solo es `sticky` desde 1000 px.
- **Cobertura de pruebas.**
  - Riesgo: retirar la vista previa elimina la prueba «incluye los vitrales necesarios para la vista previa».
  - Mitigación: se reemplaza por la prueba de grupos y ventanales de la galería, que cubre el comportamiento nuevo.

## Verificación

- `pnpm run typecheck`, `pnpm run lint`, `pnpm run test` y `pnpm run build`.
- Capturas de Inicio, Proyectos, Trayectoria, Perfil, MARCOR y West:
  - a 1440 px;
  - a 1280 × 800;
  - a 390 px.
- Transiciones, teclado y movimiento reducido: revisión manual en un navegador real. Queda pendiente junto con SPEC-005 I6.
