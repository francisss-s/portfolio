# Plan — SPEC-005 Vitrales con sentido

**Estado:** en curso (2026-12-13). Cubre la integración de las dos formas (R4b) en el sitio. La generación de arte se registra en `figcraft/exploracion/vitrales-casos-prompts.md`.

## Decisiones

### 1. La forma es un dato del arte, no de la página

Cada vitral declara su forma en `app/ui/vitrales.ts`:

```ts
export const vitrales = {
  jade: { src: jade, form: 'roseton' },
  marcor: { src: marcor, form: 'ventanal' },
  …
} satisfies Record<string, Vitral>
```

Así una página no puede pedir un ventanal y recibir un círculo. `ArtName` sigue siendo la clave. Durante la transición conviven las dos formas: los círculos actuales se declaran `roseton` hasta que se reemplacen.

### 2. Fondo transparente en lugar de recorte

- **Hoy:** el círculo se recorta con `clip-path: circle()` para esconder el fondo azul de la imagen, que es distinto de `--canvas`.
- **Problema:** un arco apuntado no se recorta bien con CSS y las ventanas generadas no son idénticas al píxel.
- **Decisión:** los ventanales se entregan con fondo transparente. Un script de preparación borra el fondo azul que toca los bordes de la imagen (relleno por inundación desde las esquinas, con tolerancia de color) y escribe WebP con alfa en `app/assets/vitrales/`.
- **Qué se conserva:** el borde de piedra y el vidrio quedan intactos, y `astro:assets` sigue generando los tamaños responsive.
- **Ventaja:** sirve igual para la miniatura, la columna y la transición, sin máscaras por forma.
- **Resultado:** el rosetón de Inicio también se preparó con alfa, así que `clip-path: circle()` se retiró por completo.

Script: `scripts/preparar-vitral.mjs <entrada.png> <salida.webp>`. Usa `sharp`, que ya es dependencia de producción de Astro, así que no se agrega ninguna. Es una herramienta de autoría que no corre en el build: el resultado se versiona.

### 3. Medidas por forma

| Lugar | Rosetón (1:1) | Ventanal (2:3) |
| --- | --- | --- |
| Portada de Inicio | hasta 620 px | — |
| Columna derecha (Proyectos y lectura, ≥1000 px) | ancho hasta 440 px | ancho `min(100% − 64px, 440px, (100svh − cabecera − 160px) · 2/3)`; la altura nunca supera la ventana del navegador, para que el sticky funcione en pantallas de laptop |
| Sello en móvil (<1000 px) | 96–112 px | 80 × 120 px (72 × 108 px a ≤540 px) |
| Miniatura de entrada | 72 / 112 px | 48 × 72 / 75 × 112 px, centrada en la misma columna de 72 / 112 px para no mover el texto |

- **Contenedor de Proyectos:** `.vitral-glass` toma `aspect-ratio` de la forma del arte por defecto. Las vistas previas usan `object-fit: contain`, así que mientras convivan formas, un círculo se ve centrado dentro de un ventanal sin deformarse.
- **Destello:** el reflejo del puntero (`::after`) usa la imagen como máscara (`mask-image` con el mismo `src` no es viable con srcset), así que se recorta con radios. Un círculo en el rosetón; arco arriba y recto abajo en el ventanal.
- **Rotación:** la miniatura gira −6° al pasar el puntero. En el ventanal se reduce a −3°, porque una ventana girada se ve caída.
- **Índice en móvil:** por debajo de 1000 px, el ventanal de Proyectos se limita a 220 px de ancho.
- **Carga:** el vitral principal está sobre el pliegue, así que usa `loading="eager"`; `fetchpriority="high"` queda solo para la portada. `sizes` va por variante (portada, índice y lectura) para que el sello móvil no descargue 640 px. Las vistas previas extra siguen en `lazy`.

### 4. Transiciones

- **Miniatura y ventanal:** ambos tienen proporción 2:3, así que el morph de View Transitions es limpio.
- **Rosetón:** solo existe en Inicio, que no tiene una miniatura propia.
- **Lo que no cambia:** `transition:name="vitral"` y los scripts de ida y vuelta.

## Archivos

- `app/ui/vitrales.ts`: estructura `{ src, form }` y tipo `VitralForm`.
- `app/ui/Vitral.astro`: clase de forma, proporciones, medidas, destello y sin `clip-path` para el ventanal.
- `app/ui/ProjectEntry.astro`: miniatura según la forma.
- `app/features/projects/ProjectsIndex.astro` y el script de vista previa en `BaseLayout.astro`: sin cambios de lógica, solo verificar que el `data-art` siga funcionando.
- `scripts/preparar-vitral.mjs`: preparación con alfa.
- `app/content/portfolio.ts`: `art` de cada caso cuando su vitral esté aprobado.
- Pruebas: la forma se refleja en clases (`vitral--ventanal`, `entry-thumb--ventanal`); ninguna imagen de caso usa `roseton` una vez completada la serie.

## Riesgos

- **Halo azul en el borde:** el relleno por inundación puede dejar un halo si el borde de piedra se funde con el fondo. Mitigación: tolerancia ajustable, un píxel de erosión del alfa y revisión visual sobre `--canvas`.
- **Peso:** el WebP con alfa pesa más que el JPG. Mitigación: `widths` acotados (320/640, y 112/224 para las miniaturas) y calidad 82.
- **Altura del ventanal en pantallas bajas:** se resuelve con el límite por `svh`.
- **Arte mezclado durante la transición:** se acepta temporalmente; el objetivo es que todos los casos tengan ventanal.

## Verificación

- typecheck, lint, pruebas y build, con y sin `BASE_PATH`.
- Capturas a 1754 px, 1280×800 y 390 px de un caso con ventanal, de Proyectos con vista previa y de Trayectoria.
- Prueba manual de la transición entre la miniatura y el caso, y con movimiento reducido (SPEC-004 T8).
