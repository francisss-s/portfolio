# Tareas — SPEC-005

## Arte (Codex, registro en `figcraft/exploracion/vitrales-casos-prompts.md`)

- [x] A1 Piloto 1 en círculo (MARCOR, Balanceo): descartado por material y forma.
- [x] A2 Piloto 2: rosetón Jade y ventanal MARCOR. Se aprueba la forma.
- [x] A3 Serie laboral v1 (R4c): cinco ventanales coherentes; acabado de «libro para colorear» y West repite la rueda de agua de CyD.
- [x] A4 Serie laboral: v2 (acabado sobrio), v3–v4 (acentos de marca), v5 (West en 3 paños). Cargada en el sitio; pendiente aprobación final de Francisco.
- [x] A5 Rosetón Jade v3: recuperar el carácter de la figura y quitar el lóbulo con forma de corazón. Cargado en Inicio; la figura mejora poco frente a v2.
- [x] A6 Serie personal de noche (R4e), con trébol de luna: Lumoria, Flix Finder, Nava YT, Balanceo, FichaNet, CrocheSer y Mercadito. Lámina: `figcraft/exploracion/serie-personal-v1.jpg`; comparación con la serie de día: `serie-dia-noche-v1.jpg`.
- [x] A7 Páginas (R4f): Proyectos, Perfil/404 y Contacto como ventanales con la figura. Lámina: `figcraft/exploracion/paginas-v1.jpg`.

## Integración (plan.md)

- [x] I1 (R4b) `vitrales.ts` con `{ src, form }`; los círculos actuales quedan como `roseton`.
- [x] I2 (R4b) `scripts/preparar-vitral.mjs`: fondo transparente por relleno desde las esquinas, WebP con alfa.
- [x] I3 (R4b) `Vitral.astro` y `ProjectEntry.astro`: proporción, medidas, destello y miniatura por forma.
- [x] I4 Pruebas de forma en las clases y en los casos.
- [x] I5 (R2, R4c) Serie laboral v2 asignada a MARCOR, Modernización documental, Planificación West, Prototipo de rutas y Trayectoria (vista previa, sin commit).
- [ ] I6 Verificación: checks, capturas y transiciones hechos (transiciones en SPEC-007, registro 2026-12-14); faltan el teclado y el movimiento reducido en un navegador real.

## Registro — 2026-12-13

- Ventanales preparados con `scripts/preparar-vitral.mjs` (WebP con alfa, unos 400 KB cada original; Astro sirve 320/640 px).
- Verificado: typecheck, lint, 23 pruebas y build de 17 páginas.
- Capturas:
  - 1754 px: MARCOR, Trayectoria y Proyectos.
  - 1280×800: MARCOR; el ventanal y su leyenda caben enteros.
  - 390 px: MARCOR y Trayectoria. El sello móvil sale vacío en la captura por la carga diferida dentro de un iframe, igual que antes; falta verlo en un navegador real.
- Camino ya no se usa en ninguna página; se conserva en el registro hasta decidir las páginas (A7).
- Serie laboral final con acentos de marca (R4c), cargada en el sitio:
  - MARCOR v5, en dorado.
  - Modernización documental v3, en azul.
  - West Planificación v4 y Rutas v4, en cian como vidrio. La v3 tenía manchas de neón y se descartó.
  - Trayectoria v4.

  Lámina: `figcraft/exploracion/serie-laboral-v4.jpg`. Typecheck, lint, 23 pruebas y build pasan; revisada en capturas a 1754 px.
- West unificado (R4d): caso `west` con 4 secciones (MRP, Simulación, Rutas, Cómo lo cuento), Trayectoria con un solo enlace, workflow y README actualizados. Mientras llega el ventanal de 3 paños, usa provisionalmente el de Planificación (v4). Typecheck, lint, 25 pruebas y build de 16 páginas pasan.
- West v5 (3 paños) cargado en `ventanal-west.webp`. Serie laboral final: `figcraft/exploracion/serie-laboral-v5.jpg` (MARCOR v5, CyD v3, West v5, Trayectoria v4). Build de 16 páginas y captura a 1754 px del caso West.
- Arte completo integrado (A5–A7):
  - Inicio usa el rosetón Jade v3, el único rosetón del sitio.
  - Todos los casos personales y todas las páginas usan ventanales.
  - Los jpg de la familia anterior (ámbar, camino, carmesí, encuentro, índigo, jade, rutas) no tenían copia en figcraft. Se movieron a `figcraft/archivo/vitrales-familia-anterior/` en vez de borrarse.
- Se retira el recorte `clip-path: circle()` de `Vitral.astro` y `ProjectEntry.astro`: con el fondo transparente ya no hace falta.
- El vitral principal pasa a `loading="eager"` porque está sobre el pliegue: con carga diferida, la captura del caso Lumoria salía vacía. Además, `sizes` cambia por variante para que el sello móvil no descargue la versión de 640 px.
- Por debajo de 1000 px, el ventanal del índice se limita a 220 px de ancho; a 390 px ocupaba casi toda la pantalla.
- Verificado:
  - typecheck, lint, 25 pruebas y build de 16 páginas;
  - capturas a 1754 px: Inicio, Proyectos, Perfil, Contacto, MARCOR, Trayectoria, West y Lumoria;
  - capturas a 390 px: Inicio, Proyectos y Lumoria. El sello móvil ahora se ve.
