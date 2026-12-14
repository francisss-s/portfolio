# SPEC-004 — Experiencia actual, casos más completos y transiciones

**Estado:** Approved  
**Aprobación:** El 2026-12-12 Francisco pidió agregar su experiencia laboral actual, más información en el detalle de los casos y más transiciones. Autorizó contar MARCOR «a grosso modo» y entregó cargo, stack y trabajos. La generación de vitrales nuevos queda fuera hasta que responda cómo quiere hacerla.  
**Relación:** extiende SPEC-003. Reemplaza la decisión de SPEC-002 de dejar MARCOR fuera, solo en el nivel general autorizado.

## Resultado para el usuario

Una persona de RR. HH. ve primero dónde trabaja Francisco hoy, qué construye y con qué stack. Puede seguir leyendo de un caso a otro sin volver al índice. La navegación conserva la continuidad visual: el vitral, el título y la hoja acompañan el cambio de página.

## Fuente del contenido de MARCOR

Mensaje de Francisco del 2026-12-12:

- **Cargo:** Desarrollo Informático.
- **Stack:** Next.js, NestJS, Python, OpenClaw, agentes de IA, Dokploy, T3 Code, Claude, Codex y orquestación.
- **Qué hace el equipo:** crea sistemas a solicitud de la empresa.
- **Sistema de bodega con flujo entre distintos usuarios:** Francisco hizo el backend, el frontend y los agentes. Además sigue cómo lo usan y qué herramientas necesitan para integrarlas.
- **Sistema de control de agentes, en construcción:** para gestionar, controlar y medir los agentes que usan.
- **Herramientas internas para organizar proyectos:** generan kanban y Gantt.
- **Agentes que miden el desarrollo con IA:** permiten ver cómo trabajan los agentes y documentar la evolución de cada proyecto.
- **Infraestructura en construcción:** un NAS y un servidor de IA local.

Mensaje de Francisco del 2026-12-13 (respuesta a las dudas abiertas):

- **Inicio en MARCOR:** 13 de octubre de 2026. Se publica como «Desde octubre de 2026».
- **Antes del sistema:** no había nada; el proceso se hacía de forma manual.
- **Sistema de bodega, cuatro roles:**
  - Oficina Técnica define las partidas de cada obra y, por partida, genera solicitudes de materiales.
  - Adquisiciones revisa si hay stock en bodega; si no, cotiza y compra. La compra se aprueba fuera del sistema y se sube la OC firmada.
  - Con la compra registrada, Bodega Central y Bodega de Obra esperan la recepción.
  - Bodega Central mantiene inventario, recibe y envía materiales a obra.
  - Bodega de Obra recibe (desde Bodega Central o de la compra) y anota las salidas de materiales a la obra para controlarlos.

Restricciones:

- Solo se publica este nivel general. Los cuatro roles del flujo de bodega están autorizados por el mensaje del 2026-12-13.
- No se publican nombres de sistemas internos, datos, pantallas, métricas ni detalles del contrato.
- Los detalles de `figcraft/exploracion/marcor-caso.png` que Francisco no confirmó (canales, tipo de aplicación, base de datos) no se publican.

## Requisitos

- **R1. Caso MARCOR.** `/trayectoria/marcor` es un caso laboral con:
  - estado «Experiencia actual»;
  - el cargo y el stack de la fuente;
  - una lista «Lo que hice»;
  - cuatro secciones;
  - una nota de alcance que explica que el caso se describe a grandes rasgos.
- **R2. MARCOR primero.** MARCOR encabeza:
  - la ficha «En resumen» (Experiencia);
  - la experiencia profesional de Inicio;
  - Trayectoria.

  Proyectos lo incluye entre los laborales, y el contador refleja el total.
- **R3. «Lo que hice».** Un caso puede declarar una lista de aportes concretos, que se muestra después de la ficha técnica. Es opcional: los casos sin aportes revisados no muestran la lista.
- **R1b. Período y pasos.** Un caso puede declarar un período confirmado, que se muestra en la ficha técnica, y una sección puede declarar pasos de un proceso, que se muestran como lista numerada. MARCOR usa ambos.
- **R4. Etiquetas de sección.** Las notas al margen («01 / Contexto»…) pueden definirse por sección cuando la etiqueta genérica no corresponde.
- **R5. Anterior y siguiente.** Cada caso termina con enlaces al caso anterior y al siguiente de la misma sección (Proyectos o Trayectoria), dentro de un `nav` con nombre accesible.
- **R6. Transiciones.**
  - El título de una entrada se transforma en el título del caso.
  - Al volver de un caso a una lista, el vitral se reduce hasta la miniatura del caso si está en la página.
  - La hoja de papiro se mantiene entre páginas de lectura.
  - La marca de sección del menú se desliza a la sección nueva.
  - Las entradas aparecen suavemente al entrar en pantalla, solo donde el navegador lo soporta.
- **R7. Movimiento reducido y sin soporte.** Con `prefers-reduced-motion` ninguna de las transiciones de R6 se anima. Sin View Transitions ni animaciones ligadas al scroll, la navegación y el contenido son iguales.

## Escenarios de aceptación

1. En `/`, la ficha «Experiencia» empieza por «Desarrollo Informático en MARCOR», y la primera entrada de experiencia lleva a `/trayectoria/marcor`.
2. En `/trayectoria/marcor` se leen el cargo, «Desde octubre de 2026», el stack, «Lo que hice», los cuatro roles del flujo de bodega en orden y la nota de alcance. Los casos sin período no muestran esa fila.
3. Al final de Lumoria, «Siguiente» lleva a Flix Finder. Al final de MARCOR, «Siguiente» lleva a Modernización documental.
4. Desde `/proyectos`, al abrir Lumoria, el título de la entrada se convierte en el título del caso. Al volver, el vitral regresa a la miniatura. Con movimiento reducido ambos cambios son inmediatos.
5. Al pasar de Trayectoria a MARCOR, la hoja permanece y cambia su contenido.

## Fuera de alcance

- Vitrales nuevos: MARCOR usa temporalmente el vitral Encuentro. Su sistema de significado se define en SPEC-005.
- Fechas, equipo y enlaces de los demás casos, hasta que Francisco los entregue.
- Capturas de producto y diagramas.

## Dudas abiertas

Resueltas el 2026-12-13: fecha de inicio, interpretación de «bodega» y detalle del flujo. Los vitrales pasan a SPEC-005.
