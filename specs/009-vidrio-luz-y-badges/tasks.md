# Tareas — SPEC-009

- [x] T1 (R3, R5) `tech-icons.ts` con su prueba de cobertura, y `TechBadge` + `StackList`.
- [x] T2 (R4) Badges en tarjetas, Trayectoria, Inicio, ficha y capas de Perfil.
- [x] T3 (R1, R2) Luz de vitral en `BaseLayout`, con movimiento reducido.
- [x] T4 Verificación del fondo y los badges: checks, capturas, movimiento reducido y Lighthouse.
- [ ] T5 (R6) `scripts/vitral-marco.mjs`: plantillas de rosetón y ventanal.
- [ ] T6 (R7) `scripts/vidrio-por-piezas.mjs`.
- [ ] T7 (R8, R9) Piloto: escenas nuevas de Inicio y MARCOR, procesadas y revisadas con Francisco.
- [ ] T8 Serie completa, después de que Francisco apruebe el piloto.

## Registro

### 2026-12-14 — Fondo y badges

**Badges**
- `tech-icons.ts` asigna a cada tecnología su logo o `null`. Una tecnología sin decisión detiene el build y la prueba.
- Sin logo, el badge usa un vitral diminuto (arco y cuatro paños con cruz de plomo). Un rombo se confundía con la marca de trabajo de Perfil, y un cuadrado, con una casilla.

**Fondo**
- Dos manchas (día y noche) y un haz de bandas de color, solo con `transform` y `opacity`.
- El elemento lleva `transition:persist`, pero el navegador reinicia sus animaciones al trasladarlo. En `astro:after-swap`, un retraso negativo igual al tiempo transcurrido las deja donde iban; se verificó en el navegador que la posición avanza sin saltos entre páginas.

**Verificación**
- 48 pruebas, typecheck y lint limpios, build.
- El único JavaScript de cliente sigue siendo el del router.
- Lighthouse con base `/portfolio`: 100 en las cuatro categorías en Inicio y West, en móvil y escritorio. LCP en móvil: 1,9 s en Inicio y 1,4 s en West; CLS 0.
- La regla de movimiento reducido detiene las animaciones (`.ambient > * { animation: none }`). Se revisó en el CSS, sin emular la preferencia en el navegador.
