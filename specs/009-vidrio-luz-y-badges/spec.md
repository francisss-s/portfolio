# SPEC-009 — Vidrio real, luz en movimiento y badges de tecnologías

**Estado:** Approved  
**Aprobación:** 2026-12-14. Francisco pidió:
- «más dinamismo con el fondo, para que no sea tan estático»;
- badges para las tecnologías, «para darles más identificación»;
- vitrales con «la sección de cada color, para que se reconozca como si fuera construido de verdad», con mejor perspectiva y simetría.

Eligió, entre las opciones presentadas:
- vitrales: el **híbrido con piloto**;
- fondo: la **luz de vitral**;
- badges: **logo + nombre**.

## Problema

- **El fondo es plano y quieto.** La única luz está en algunos bloques (los resplandores de día y de noche de SPEC-006).
- **Las tecnologías son rectángulos de texto iguales.** Leer la lista cuesta, y una tecnología no se distingue de otra de un vistazo.
- **Los vitrales parecen pintura sobre vidrio, no vidrio de colores.** El cielo, los cerros y la piedra tienen degradados y textura dentro de una misma área. Las líneas de plomo solo contornean figuras y no separan cada color.
- **La perspectiva es de ilustración.** Cajas y bodegas aparecen en tres cuartos y con profundidad.
- **La simetría falla.** Los lóbulos del rosetón tienen tamaños distintos, y las luces de los ventanales no tienen el mismo ancho.

## Requisitos

### Fondo

- **R1. Luz de vitral.** Detrás del contenido, manchas de luz de colores, como la que proyecta un vitral al sol, se desplazan lentamente.
  - Usan los tonos de la paleta: oro, luz de día y luz de noche.
  - Son decorativas: no reciben foco ni eventos, y el lector de pantalla no las anuncia.
  - No bajan el contraste del texto por debajo de AA.
- **R2. Movimiento responsable.**
  - Solo CSS, animando `transform` y `opacity`: sin canvas, WebGL ni JavaScript.
  - Con `prefers-reduced-motion: reduce` la luz queda quieta.
  - El puntaje de Lighthouse se mantiene (SPEC-007).

### Badges

- **R3. Logo + nombre.**
  - Cada tecnología se muestra con su logo monocromo (Simple Icons) junto al nombre.
  - El logo es decorativo; el nombre es el texto accesible.
  - Las tecnologías sin logo disponible usan una marca de pieza de vidrio propia del sitio, nunca un logo inventado.
- **R4. En todo el sitio.** Los badges aparecen en las tarjetas, Trayectoria, Inicio, la ficha de cada caso y las herramientas por capa de Perfil.
- **R5. Sin costo en el cliente.** Los SVG se incrustan al construir el sitio. Simple Icons queda como dependencia de desarrollo y no agrega JavaScript.

### Vitrales

- **R6. Marco con simetría exacta.** El marco, la tracería y los parteluces se generan como SVG por código. Hay una plantilla de rosetón y otra de ventanal, con lóbulos y luces idénticos.
- **R7. Vidrio por piezas.**
  - Cada color es una pieza separada por una línea de plomo.
  - No hay degradados dentro de una pieza; solo una textura de vidrio uniforme.
  - El detalle pintado (grisalla) se limita a rasgos mínimos.
  - Un script reduce cada escena a piezas de color plano y traza el plomo en sus bordes.
- **R8. Escenas planas y frontales.**
  - Las escenas se regeneran sin perspectiva de tres cuartos: figuras de frente o de perfil, horizonte recto.
  - Conservan los motivos aprobados en SPEC-005; ningún vitral incluye logos ni texto.
- **R9. Piloto antes de la serie.**
  - Primero se rehacen el rosetón de Inicio y el ventanal de MARCOR.
  - La serie completa (16 vitrales) se hace solo después de que Francisco apruebe el piloto.

## Escenarios de aceptación

1. **Movimiento normal:** con el sistema en movimiento normal, la luz del fondo se desplaza en Inicio y en un caso. Con movimiento reducido, queda quieta.
2. **Badges:** cada tecnología de un caso muestra un logo o la marca de pieza, más su nombre. El nombre accesible del badge es solo el nombre.
3. **Piloto:** en los vitrales del piloto, cada color está rodeado de plomo. Los lóbulos del rosetón y las luces del ventanal son simétricos al reflejarlos.
4. **Rendimiento y accesibilidad:** el build no agrega JavaScript de cliente, y Lighthouse se mantiene en 100 en Inicio y en un caso.

## Restricciones

- No se copian recursos de franquicias.
- Los logos de tecnologías se usan solo para identificar herramientas usadas (uso nominativo), en monocromo.
- Tanto la luz del fondo como los vitrales mantienen su alternativa textual: el contenido se entiende sin ellos.

## Dudas abiertas

- Ninguna por ahora. El piloto decide la dirección de la serie completa.
