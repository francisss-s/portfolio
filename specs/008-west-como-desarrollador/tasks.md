# Tareas — SPEC-008

El cambio es de contenido y reutiliza los componentes de SPEC-006 (`ProcessFlow`, `OutcomeSummary`, `CaseFile`), así que no requiere un plan separado.

- [x] T1 (R1, R2, R3, R4, R7) Reescribir los casos de West y CyD en `app/content/portfolio.ts`.
- [x] T2 (R3) `CaseArticle` muestra el resumen de resultados después de «Lo que hice».
- [x] T3 (R5) Inicio (`home.experience`) y Trayectoria (`pages.ts`): relatos, formación y alcance.
- [x] T4 (R6) `stack.ts`: tecnologías nuevas y la capa «Optimización y rutas».
- [x] T5 Pruebas de los escenarios 1 a 4, incluida la ausencia de nombres de clientes y productos.
- [x] T7 Nombres genéricos en las especificaciones 002 a 007. La prueba de nombres pasa a verificar la descripción genérica: los nombres no se escriben en el repositorio público.
- [x] T8 (R8) Texto de «Inspiración» en Perfil: la luz de los vitrales.
- [x] T6 MARCOR: Francisco confirmó cargo y stack; el caso queda como está.

## Registro

### 2026-12-14

**Checks.**
- `test`: 45 pruebas.
- `typecheck`: 0 errores.
- `lint`: limpio.
- `build` con y sin `BASE_PATH=/portfolio`.
- `dist/` no contiene los nombres del cliente, del producto ni del prototipo.

**Capturas a 1440 px.** West, CyD y Trayectoria.
- Los períodos y la base técnica caben en la ficha.
- En Trayectoria, los chips de West ocupan dos líneas.
