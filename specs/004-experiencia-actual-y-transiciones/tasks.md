# Tareas — SPEC-004

- [x] T1 (R1, R3, R4) Modelo: `contributions` y `label` por sección opcionales; caso MARCOR con la fuente del 2026-12-12.
- [x] T2 (R2) MARCOR primero en ficha, experiencia de Inicio (tres columnas desde 1200 px) y Trayectoria; ruta en el workflow de despliegue.
- [x] T3 (R5) `siblingCases` y navegación anterior/siguiente por sección.
- [x] T4 (R6) Título → `h1` (`titulo-<slug>`), papiro persistente, marca del menú deslizante, aparición con `animation-timeline: view()`.
- [x] T5 (R6) Vuelta del vitral a la miniatura en `astro:before-swap`.
- [x] T6 (R7) Movimiento reducido: la regla global anula los grupos de View Transitions; la aparición solo existe con `no-preference`.
- [x] T7 Pruebas: MARCOR, aportes, etiquetas, anterior/siguiente, nombres de transición únicos, marca del menú.
- [x] T9 (R1b) Período «Desde octubre de 2026», pasos del flujo de bodega y período en Trayectoria (2026-12-13).
- [ ] T8 Revisión manual en navegador de las transiciones (ida y vuelta, papiro, menú) y con movimiento reducido.

## Registro — 2026-12-12

- Verificado: typecheck, lint, 22 pruebas, build (17 páginas) con y sin `BASE_PATH`, capturas a 1754 px de Inicio y MARCOR.
- MARCOR usa el vitral Encuentro de forma provisional.
- Sin período: falta la fecha de inicio.
- «Sistema de bodega» interpreta «bodeguero» del mensaje de Francisco, consistente con la exploración previa; confirmar.

## Registro — 2026-12-13

- Francisco confirmó la fecha de inicio (13 de octubre de 2026) y explicó el flujo de bodega entre Oficina Técnica, Adquisiciones, Bodega Central y Bodega de Obra; antes el proceso era manual.
- Modelo: `period` opcional en el caso y `steps` opcional en la sección. La nota al margen de Trayectoria admite una tercera línea.
- «Bodega de Obra recibe desde Bodega Central o desde la compra» interpreta «recibir ya sea de bodega central o de obra», junto con que ambas bodegas esperan la recepción de lo comprado.
- Verificado: typecheck, lint, 22 pruebas, build de 17 páginas y captura a 1754 px de MARCOR.
