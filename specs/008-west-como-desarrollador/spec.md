# SPEC-008 — Casos laborales contados desde el trabajo

**Estado:** Approved  
**Aprobación:** 2026-12-14. Francisco pidió revisar West para que lo muestre bien como desarrollador. Respondió las dudas de la propuesta y pidió «hacer lo mismo con CyD y MARCOR si hace falta».

**Fuentes revisadas por Francisco** (entregadas el 2026-12-14):
- Su perfil maestro de postulaciones (documento privado, actualizado el 2026-12-06): el contenido de los casos.
- PDF de su perfil de LinkedIn: las fechas.

## Problema

Los casos de West y CyD eran honestos, pero hablaban más de lo que no se afirmaba que del trabajo hecho:

- **Publicaban notas editoriales internas.** Por ejemplo: «No se inventa una causa…», «eso no basta para afirmar…», «requieren revisión», «Cómo lo cuento», «según el contenido profesional revisado». Quien recluta lo lee como desconfianza del propio autor.
- **No contaban qué se construyó.** Faltaban el problema, el rol, las decisiones y la base técnica.
- **West destacaba lo negativo.** Su resumen de resultados empezaba con «No se entregó» y «Por revisar».
- **Faltaban los períodos,** así que la experiencia más larga (3 años en West) parecía la menor.

## Decisiones de Francisco

1. **Nombres genéricos.** Solo se nombran las empresas empleadoras (MARCOR, CyD Tecnología, West Ingeniería). El cliente de West es «una cervecería importante del sur de Chile». No se nombran productos internos, sistemas ni el ERP.
2. **El prototipo de rutas** se pausó, pero alcanzó resultados teóricos.
3. **Stack de West:** HTML, CSS, JavaScript y jQuery; Oracle PL/SQL con procedimientos almacenados sobre Oracle Database en AWS; Python, OR-Tools y Pyomo. Del perfil maestro: Docker, OSRM y OpenStreetMap para el prototipo de rutas.
4. **La simulación** incluía estimar horas hombre y personal por turno.
5. **Se publica la reflexión sobre PL/SQL** («Mirada de hoy»).

## Requisitos

- **R1. Períodos.**
  - West: de diciembre de 2022 a noviembre de 2025.
  - CyD: de diciembre de 2025 a mayo de 2026.
  - Ambos aparecen en la ficha del caso y en Trayectoria. Esto cierra la duda abierta de SPEC-006.
- **R2. Casos reescritos.** West y CyD siguen el orden «lo que hice → problema → decisiones → resultado → mirada de hoy». No queda texto editorial interno.
- **R3. Resultados de West en lenguaje neutro, después de «Lo que hice».**
  - MRP: «Adoptado por el cliente».
  - Simulación: «No llegó a entregarse».
  - Rutas: «Prototipo en pausa, con resultados teóricos».
- **R4. Diagramas.**
  - West: recetas → árbol de composición → MRP → inventario.
  - CyD: herramientas → ambiente de pruebas → por unidades → fuera de horario punta.
- **R5. Trayectoria e Inicio** cuentan lo mismo que los casos.
  - La formación indica que el título se obtuvo con distinción (noviembre de 2024) e incluye el inglés B2 (EF SET 59/100).
  - Se eliminan las notas internas de esa página.
- **R6. Base técnica completa** en cada caso. `stack.ts` suma la capa «Optimización y rutas».
- **R7. Un caso por empresa.** El caso de CyD pasa a llamarse «CyD Tecnología», como «West Ingeniería». La URL no cambia.

## Ajuste adicional

- **R8. Perfil, «Inspiración».** Pedido de Francisco el 2026-12-14: contar que la gracia de los vitrales es la luz, porque al atravesarlos el sol llena los lugares de colores. Se conecta con su motivación de ver su software en uso, según su perfil maestro.

## Restricciones

- **No se publica** nada de lo siguiente, aunque esté en el perfil maestro:
  - renta;
  - ubicación;
  - brechas profesionales;
  - historias personales.
- **No se inventan** métricas, usuarios ni causas.
  - «Redujo desperdicios» (LinkedIn) no se usa porque no está medido.
  - El tiempo de despliegue en CyD usa la cifra del perfil maestro, «menos de la mitad según los pipelines», y no el 70 % de LinkedIn.
- **No se afirma** que la simulación optimizó la producción ni que las rutas operan en producción o en tiempo real.

## Escenarios de aceptación

1. **West:** muestra el período, «Lo que hice» (7 puntos), los resultados después de «Lo que hice», el flujo del MRP y las cinco secciones (El problema, MRP, Simulación, Rutas, Mirada de hoy).
2. **CyD:** muestra el período, «Lo que hice» y el flujo de la migración.
3. **Ningún caso laboral** nombra al cliente de West, sus productos, el ERP ni el nombre interno del prototipo. La prueba comprueba la descripción genérica del cliente; para no publicarlos, no escribe los nombres prohibidos.
4. **Trayectoria** fecha las tres experiencias.

## Dudas abiertas

- **MARCOR (resuelta el 2026-12-14).** Francisco confirmó que lo correcto es lo que dijo en la conversación: cargo «Desarrollo Informático» y stack Next.js, NestJS, Python, Dokploy, agentes de IA, Claude y Codex. El sitio ya lo muestra así y no cambia. El perfil maestro está desactualizado en ese punto.
- **Documentos anteriores (resuelta el 2026-12-14).** A pedido de Francisco, las especificaciones 002 a 007 ya no nombran al cliente de West ni al prototipo de rutas. El historial de Git los conserva: borrarlos de ahí exige reescribirlo, y no se hizo.
