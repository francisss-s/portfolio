# SPEC-006 — Composición con jerarquía

**Estado:** Approved  
**Aprobación:** 2026-12-13. Francisco pidió que el contenido «no quede tan soso en cuanto a cómo se distribuye, no tan simplista». Revisó el diagnóstico y eligió las opciones B + C («dale vamos con b + c»).  
**Relación:**
- Usa los ventanales de SPEC-005.
- Mantiene las transiciones de SPEC-004.
- Reemplaza la vista previa en columna fija de Proyectos (SPEC-003).

## Problema

El diagnóstico se hizo el 2026-12-13, con capturas de página completa.

1. **Un solo molde.** Perfil, Trayectoria, Contacto, 404 y los 10 casos usan la misma composición: papiro a la izquierda y vitral fijo a la derecha. Al navegar parece que no se cambia de lugar. En las páginas largas, la columna derecha queda vacía bajo el vitral.
2. **Filas idénticas.** Proyectos muestra 10 filas iguales, y los ventanales se ven del tamaño de un sello (75 px). `DESIGN.md` §4.3 dice que los proyectos no serán tarjetas idénticas.
3. **Sin jerarquía.** En Inicio, la experiencia actual pesa lo mismo que la anterior, y los proyectos propios son dos filas más.
4. **Estructura contada como texto corrido.**
   - El flujo de bodega es una lista.
   - Trayectoria no se lee como una línea de tiempo.
   - El stack son etiquetas sueltas (`DESIGN.md` §7.3 pide agruparlo por capa).

## Resultado para el usuario

- Cada página tiene una forma propia que corresponde a su contenido: galería, línea de tiempo, perfil editorial o caso con ficha.
- Quien revisa el perfil, especialmente RRHH, ve primero lo actual. Puede recorrer experiencia, estado y tecnologías con la vista sin leer párrafos.
- Lo que tiene estructura se ve como estructura:
  - el flujo de bodega como diagrama;
  - los trabajos de West con su estado;
  - las herramientas agrupadas por capa.

## Requisitos

### B — Cada página con su forma

- **R1. Apertura de capítulo.** Proyectos, Trayectoria, Perfil y cada caso abren con una cabecera: título y bajada a un lado, su ventanal al otro, sobre el fondo oscuro. Lo que sigue a la apertura es distinto en cada página.
- **R2. Inicio con jerarquía.**
  - La experiencia actual (MARCOR) se destaca: su ventanal, la marca «Actual» en texto, el resumen y el flujo de bodega abreviado.
  - CyD y West quedan como entradas secundarias, con su ventanal pequeño.
  - Los proyectos propios ocupan una banda «de noche» con dos destacados. El resto de los proyectos personales y en equipo aparecen como ventanas pequeñas enlazadas, con su nombre y su estado.
- **R3. Proyectos como galería.**
  - Dos grupos con encabezado propio: «De día» (trabajo) primero y «De noche» (proyectos propios y en equipo) después.
  - Cada proyecto es una tarjeta con su ventanal visible y una luz que corresponde a su grupo, además de su etiqueta, título, resumen y tecnologías.
  - Los filtros se mantienen. Un grupo sin resultados se oculta completo.
  - Se retira la vista previa en columna fija: cada tarjeta ya muestra su vitral.
  - En móvil, la tarjeta es horizontal para que la lista no se alargue de más.
- **R4. Trayectoria como línea de tiempo.**
  - Recorrido vertical del presente al pasado.
  - Cada parada muestra empresa, cargo, ventanal, resumen y enlace al caso.
  - El período aparece solo si Francisco lo confirmó.
  - La experiencia actual lleva la marca «Actual» en texto, no solo en color.
  - La formación cierra el recorrido.
- **R5. Caso con ficha.**
  - Tras la apertura, el relato sigue en la hoja de papiro.
  - A su lado, una ficha fija reúne participación, período, estado y base técnica, que siguen a la vista mientras se lee.
  - En móvil, la ficha aparece antes de la hoja.
- **R6. Perfil editorial.**
  - Sin papiro: los tres principios en columnas numeradas.
  - Las herramientas por capa (R9).
  - La inspiración como bloque aparte.
  - Un cierre hacia Contacto.
- **R7. Contacto y 404 se mantienen.** Son cortas y la hoja de papiro funciona como carta. Conservan su composición.

### C — El contenido como diagrama

- **R8. Flujo de bodega.**
  - Los cuatro roles del caso MARCOR se muestran como un diagrama de pasos conectados: horizontal en pantallas anchas, vertical en móvil.
  - Sigue siendo una lista ordenada, legible sin estilos.
  - Inicio repite solo los nombres de los roles, tomados del mismo dato.
- **R9. Herramientas por capa.** Perfil agrupa las tecnologías en Lenguajes, Frontend, Backend, Datos, Cloud y despliegue, e IA.
  - Cada tecnología enlaza a los casos donde aparece.
  - La lista se deriva de los casos: no se agrega ninguna tecnología que no figure en un caso, y toda tecnología de un caso tiene una capa.
- **R10. Estado por trabajo en West.**
  - Un resumen al inicio del caso muestra los tres trabajos con su resultado: adoptado, no entregado y por revisar.
  - Cada resultado se comunica con texto y con una forma, no solo con color.

## Escenarios de aceptación

1. **Inicio:** la primera entrada de experiencia es MARCOR, con «Actual», su ventanal y los cuatro roles en orden. CyD y West aparecen como entradas secundarias.
2. **Proyectos:** el grupo «De día» precede a «De noche» y contiene los 3 casos laborales; «De noche» contiene los otros 7. Cada tarjeta muestra su ventanal. Al filtrar por «Laborales» se oculta el grupo «De noche».
3. **Trayectoria:** muestra tres paradas laborales y la formación, en ese orden. Solo MARCOR muestra un período y la marca «Actual». Cada parada laboral enlaza a su caso.
4. **Caso:** el `h1` está en la apertura. La ficha contiene participación, estado y base técnica cuando existen. La hoja conserva aportes, decisión, secciones, alcance y navegación entre casos.
5. **MARCOR:** el flujo es una lista ordenada de los cuatro roles, dibujada como diagrama.
6. **West:** el resumen muestra MRP (adoptado), Simulación (no entregada) y el prototipo de rutas (por revisar), cada uno con texto.
7. **Perfil:** cada tecnología de cada caso aparece en exactamente una capa y enlaza a los casos que la usan.
8. **Movimiento:** la miniatura de un caso en Inicio, Proyectos o Trayectoria crece hasta el ventanal del caso, y al volver se reduce hasta ella. Con movimiento reducido no hay animación.
9. **Accesibilidad:**
   - un `h1` por página y encabezados en orden;
   - foco visible;
   - sin violaciones automatizables de axe;
   - el contenido se lee completo sin JavaScript;
   - los filtros empiezan ocultos.

## Restricciones

- No se inventan fechas, métricas, clientes ni tecnologías. CyD y West no muestran período hasta que Francisco lo confirme.
- Se usan tokens. Si un color nuevo es necesario (la luz de día y de noche), se agrega como token con su contraste verificado.
- Sin librerías nuevas, sin canvas y sin JavaScript nuevo salvo el ajuste de filtros por grupo.
- Se respetan `prefers-reduced-motion`, las áreas táctiles de 44 px y el orden de lectura lógico.

## Dudas abiertas

- **Fechas de CyD Tecnología y West Ingeniería.** Mes y año de inicio y de término, si Francisco quiere publicarlas. Mientras no estén, la línea de tiempo muestra solo el orden.

## Registro

- 2026-12-13: aprobada (B + C).
