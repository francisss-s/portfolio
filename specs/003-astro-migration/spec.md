# SPEC-003 — Migración a Astro con la primera versión del recorrido

**Estado:** Approved  
**Aprobación:** Francisco pidió el 2026-12-10 «empezar la migración real» y levantar el sitio con Node y Astro para revisar cómo va quedando. Indicó usar Node 26 mediante nvm.  
**Relación:** implementa en producción la dirección explorada en SPEC-002 (`figcraft/primera-version/`). No da por cerrado el diseño definitivo: tipografía, paleta, Piscis, capturas y redacción de casos siguen abiertos en SPEC-002.

## Resultado para el usuario

Una persona de RR. HH. o técnica abre el portafolio, entiende en segundos quién es Francisco y recorre su experiencia y proyectos en páginas reales, enlazables e indexables. Los vitrales acompañan la navegación con continuidad visual entre páginas; la lectura ocurre sobre papiro.

## Alcance

- Reemplazar React Router por Astro con salida estática para GitHub Pages.
- Llevar a rutas reales el recorrido de la primera versión: Inicio, Proyectos, Trayectoria, Perfil, Contacto y diez casos.
- Mantener contenido verificable: el texto proviene de `figcraft/primera-version/contenido.json` revisado en SPEC-002.

Fuera de alcance: rediseño visual, nuevos textos profesionales, CV, correo, capturas de producto, analítica, CMS.

## Requisitos

- **R1. Runtime y herramientas.** Node 26 y pnpm 11 en desarrollo y CI; scripts `dev`, `build`, `preview`, `typecheck`, `lint` y `test` reales y documentados en AGENTS.md.
- **R2. Rutas públicas.** `/`, `/proyectos`, `/proyectos/<slug>` para los siete casos personales o colaborativos, `/trayectoria`, `/trayectoria/<slug>` para los tres casos laborales, `/perfil`, `/contacto` y una página 404. Todas prerenderizadas y funcionando bajo el `base` de GitHub Pages.
- **R3. Continuidad de URLs.** Las rutas antiguas `/proyectos/sistema-gestor-documental`, `/proyectos/planificacion-productiva-mrp` y `/proyectos/optimizacion-rutas` redirigen al caso equivalente.
- **R4. Inicio orientado a RR. HH.** Portada con nombre, rol, frase y vitral; ficha «En resumen»; experiencia profesional antes que proyectos propios; dos proyectos con miniatura; cierre de contacto.
- **R5. Vitral como ventana.** En escritorio el vitral se muestra completo: a la derecha en portada y Proyectos, fijo a la izquierda en lectura. En pantallas angostas va dentro del flujo, sin tapar texto; en lectura es un sello sobre la hoja.
- **R6. Continuidad entre páginas.** La navegación interna usa View Transitions: el vitral se transforma de una posición a otra y, desde una miniatura de Inicio, crece hasta el vitral del caso. Sin soporte del navegador la navegación es normal.
- **R7. Vista previa en Proyectos.** En escritorio, al señalar un relato con puntero o foco de teclado, el vitral muestra el del caso con nombre y estado; al salir vuelve al de Proyectos.
- **R8. Filtros.** Proyectos filtra por personales, en equipo y laborales con `aria-pressed`, contador anunciado y estado vacío. Sin JavaScript se muestra la lista completa sin controles.
- **R9. Destello.** Luz que sigue al puntero sobre el vitral solo con puntero fino y movimiento permitido.
- **R10. Movimiento reducido.** Con `prefers-reduced-motion` no hay transformaciones ni fundidos animados; el contenido y la navegación permanecen iguales.
- **R11. Accesibilidad.** Skip link, landmarks, un `h1` por página, foco visible, nombres accesibles, `aria-current` en navegación, imágenes decorativas con `alt` vacío. Objetivo WCAG 2.2 AA.
- **R12. Rendimiento.** HTML estático; JavaScript solo para router, filtros, vista previa y destello. Imágenes optimizadas con dimensiones declaradas. Sin fuentes web en esta etapa.
- **R13. Metadatos.** Título y descripción por página, `lang="es"`, URL canónica y favicon de Fractura.

## Escenarios de aceptación

1. Al abrir `/` en un teléfono se lee nombre, rol, frase, vitral, presentación y accesos sin desbordamiento horizontal.
2. Desde Inicio, al abrir Lumoria desde su miniatura, el vitral Ámbar crece hasta la columna del caso; con movimiento reducido el cambio es inmediato.
3. En `/proyectos` en escritorio, al enfocar con Tab el enlace de Nava-yt, el vitral muestra Índigo y «Nava-yt · Núcleo en desarrollo».
4. Al pulsar «Laborales» quedan tres relatos y el contador lo anuncia; «Mostrar todos» restablece la lista.
5. `/proyectos/optimizacion-rutas` lleva al caso del prototipo de rutas en Trayectoria.
6. Una ruta inexistente muestra la página 404 con enlaces a Inicio y Proyectos.
7. `pnpm run build` genera todas las rutas en `dist/`; typecheck, lint y pruebas pasan.

## Restricciones

- No inventar contenido. Lo pendiente se omite.
- Sin GSAP ni otras dependencias de animación: View Transitions nativas cubren R6. GSAP queda como opción si una iteración demuestra una necesidad no resuelta.
- Las imágenes de exploración se copian; los originales de `figcraft/` no se mueven.

## Dudas abiertas

- Publicar ubicación, modalidad, disponibilidad y CV (pendiente de Francisco, SPEC-002).
- Redacción final de los casos con tono de logro (pendiente de revisión con Francisco).
