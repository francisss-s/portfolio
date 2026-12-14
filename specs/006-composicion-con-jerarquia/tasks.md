# Tareas — SPEC-006

- [x] T1 (R1) Tokens de día y noche, variante `opening` de `Vitral`, `PageOpening.astro`.
- [x] T2 (R3) `CaseCard.astro` y Proyectos como galería en dos grupos. Filtros por grupo. Se retira la vista previa.
- [x] T3 (R2, R8) Inicio:
  - MARCOR destacado con el flujo abreviado;
  - CyD y West como secundarias;
  - banda de noche con dos destacados y ventanas pequeñas.
- [x] T4 (R4) Trayectoria como línea de tiempo: datos en `stops` y `education`, período leído del caso.
- [x] T5 (R5, R8, R10)
  - Caso con apertura, ficha y hoja.
  - `ProcessFlow` para MARCOR.
  - `outcome` y `OutcomeSummary` para West.
- [x] T6 (R6, R9) Perfil editorial con `StackLayers`; `stack.ts` con la prueba de coherencia.
- [x] T7 Pruebas actualizadas y nuevas.
- [ ] T8 Verificación: checks, capturas y transiciones hechos (SPEC-007, registro 2026-12-14); falta la revisión manual de teclado y movimiento reducido en un navegador real.

## Registro — 2026-12-13

- **Pruebas:** typecheck, lint, 34 pruebas (incluye axe en todas las páginas) y build de 16 páginas pasan.
  - La prueba de la vista previa se reemplazó por la de grupos de la galería.
  - Hay pruebas nuevas para la experiencia destacada, el taller, la ficha, el resultado por trabajo de West, la línea de tiempo, las herramientas por capa y la coherencia de `stack.ts`.
- **Capturas:**
  - 1440 px: Inicio, Proyectos, Trayectoria, Perfil, MARCOR y West.
  - 1280 × 800: Proyectos. El título, los filtros y el encabezado «De día» caben en la primera pantalla; las tarjetas empiezan justo debajo.
  - 390 px: Inicio, Proyectos, Trayectoria y MARCOR.
- **Ajustes tras las capturas:**
  - Medida fija para el ventanal de las tarjetas, porque los ventanales recortados no tienen todos la misma proporción.
  - `align-content: start`, para que el texto de todas las tarjetas empiece a la misma altura.
  - En móvil, la ventana va sobre el texto en el destacado de MARCOR y en la línea de tiempo.
  - Ancho del `h1` de apertura a 24ch, para que «fin.» no quede sola en Perfil.
- **Limpieza:**
  - Se retiraron la variante `index`, `previews` y el script de vista previa.
  - Se retiraron `.paper .meta` y `.paper .steps`.
  - `AGENTS.md` ya no menciona la vista previa.
- **Capturas en blanco:** en capturas headless de ventana muy alta (3000 px), el ventanal de la apertura sale en blanco. A 1280 × 800 y 1440 × 1500 se ve bien. Es un efecto de la captura, igual que en SPEC-005.
- **Pendiente:** fechas de CyD y West (duda abierta de la spec). Mientras no estén, la línea de tiempo muestra «Experiencia previa».
