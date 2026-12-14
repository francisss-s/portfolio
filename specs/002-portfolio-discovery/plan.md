# Plan técnico — exploración de identidad y movimiento

Estado: exploración implementada; selección visual pendiente. Este registro consolida el trabajo de prototipado realizado durante la conversación. No es el plan de implementación del sitio React.

## Estrategia

- Conservar el sitio actual y el documento inicial de FigCraft.
- Guardar composiciones editables y exportaciones en `figcraft/exploracion/`.
- Tras el rechazo de las primeras composiciones, explorar movimiento en `conectar-gsap.html` con HTML semántico y GSAP 3.15.0, fijado por CDN únicamente en el prototipo.
- Usar una escena de tres momentos basada en la decisión de Marcor, con controles manuales y reproducción opcional. Mantener la lectura del caso independiente de la animación.
- Sin cambios en rutas, dependencias de producción ni infraestructura. No publicar.

## Riesgos y verificación

- CDN y fuentes externas: comprobar carga; conservar contenido y navegación si GSAP falla. La producción deberá resolver entrega de fuentes y dependencia mediante su propio plan.
- Movimiento: usar `gsap.matchMedia` para preferencias del sistema y ofrecer un control sin movimiento. La reproducción nunca empieza automáticamente.
- Interrupciones: finalizar la transición actual y cancelar los siguientes pasos al detener el recorrido o elegir otro momento.
- Móvil: revisar 728, 390 y 320 px mediante `html_preview`; comprobar texto, recortes y ancho del documento.
- Controles: comprobar selección de un solo paso, cambio del texto, inicio/detención y alternativa sin movimiento. No afirmar una auditoría WCAG completa ni navegación manual con teclado si no se ha realizado.

## Próxima decisión

Revisar si esta experiencia expresa la personalidad buscada antes de trasladar su dirección a FigCraft o implementarla en React. El diseño final requerirá navegación profesional, CV confirmado, estados y una validación de accesibilidad del sitio real.

## Exploración de luz y vitral

Primer prototipo completo (2026-12-09): crear documento HTML estático y autocontenido, con contenido profesional curado desde SPEC-002. Separar catálogo, recorrido y relatos como estados enlazados por hashes con atrás/adelante; conservar todas las secciones en el HTML para fallback lineal. Compartir una capa decorativa de vitrales y una textura de borde para limitar repetición de assets. GSAP 3.15.0 por CDN fijado y alternativa inmediata; sin nuevas dependencias de producción. Hash inválido muestra recuperación explícita. Filtrar catálogo con botones accesibles, no prometer demo/código públicos. Probar todas las rutas y entradas al caso, foco, historia, 320/390/728 px, cambios rápidos, reduced motion y fallo de GSAP. App React Router intacta, sin publicación.

Corrección material de borde: generar una textura PNG original de papiro con centro y exterior transparentes mediante image_gen integrado. Aplicarla con border-image sin relleno central para adaptarse a la altura del artículo; centro de lectura HTML con tono sólido y textura tenue. Retirar la filigrana SVG del papel, conservarla en una copia del boceto anterior y mantener el marco de la apertura. Verificar alfa, unión entre borde/centro, ausencia de solapes a 320/728 px y preservación de foco/movimiento reducido. No hacer pasar el raster por vector ni por asset final optimizado.

Bordes del boceto: SVG decorativo original para esquinas y detalles centrales, más reglas CSS finas. Colores de los tokens de soporte y vitral; márgenes internos suficientes para separar foco y lectura. Decoración no interactiva, sin nuevos assets raster/dependencias. Menos tamaño en 320 px. Verificar hoja y capítulo, aria-hidden/pointer-events y abrir/regresar antes de mostrar.

Boceto Lumoria vitral/papel: HTML estático nuevo en `figcraft/exploracion/`, Tinta cálida provisional y arte existente sin regenerar. Mostrar capítulo y lectura como estados; GSAP 3.15.0 fijado por CDN solo en la muestra, sin nueva dependencia. Desplazar marco decorativo y hoja, texto disponible inmediatamente. Estado, foco y contenido se actualizan sin depender de que termine una animación; cancelar tweens antes de cambios rápidos. Sin GSAP sigue funcionando, sin JavaScript queda lectura lineal. Verificar 320/728 px, abrir/regresar, reduced motion, rapidez de cambios y fallback. No mover ni sustituir otras maquetas.

Comparación de paleta: crear `comparar-paletas.html` como derivación separada del esquema de layouts. Variables de interfaz acotadas a la maqueta para mantener legible la herramienta de comparación en el tema anfitrión. Tres variantes nuevas más la referencia azul anterior; conservar selección al cambiar vista. Recorte circular CSS para evitar esquinas azules de los JPG sobre superficies nuevas, sin modificar archivos de arte. Calcular contraste de texto/acento sobre página y papel, y verificar los doce cruces de cuatro paletas por tres vistas a 320 px. La selección final y aplicación de tokens de producción quedan pendientes.

Layouts: investigar páginas originales de Locomotive (PP Fragment y Au fil de l'eau), Dennis Snellenberg y Brittany Chiang. Inspeccionar imágenes de presentación de los casos publicadas por Locomotive; mantenerlas en `figcraft/referencias/layouts/` como referencia atribuida, separada de assets propios. Crear documento de hallazgos y comparación HTML con fuentes, muestras de referencia y tres esquemas adaptados al contenido confirmado. Verificar responsive y enlaces; sin afirmar auditoría de accesibilidad, animación o rendimiento de los sitios de referencia. No cambiar la maqueta vigente ni la aplicación.

Curaduría: inventariar todos los archivos existentes de figcraft con familia, rol, estado editorial y motivo. Mantener los archivos en sus rutas para no romper HTML ni documentos nativos. Crear entrada `figcraft/README.md`, catálogo JSON y documento/tablero en `figcraft/curaduria/`. Registrar separado arte elegido, candidatos, material de referencia, reserva e historial descartado. Tablero con filtros accesibles y enlaces reales; imágenes comprimidas existentes solo para previsualización, sin generar más arte. Verificar cobertura del catálogo y destinos locales, filtros y 320/728 px. Sin migración ni publicación.

Cuatro poses nuevas: generar lectura/ámbar, exploración/jade, construcción/carmesí y contemplación/índigo como archivos separados con image_gen integrado. Cada prompt exige cambio de postura y paleta, conservando rizos, gafas, marco y material pictórico. Revisar resultados antes de entregar; no afirmar que constituyen una nueva selección. Conservar PNG y registrar prompts; JPG de entrega para comparación estática a 728/320 px. Sin cambios de maqueta vigente ni aplicación.

Exploración pictórica solicitada (2026-12-08): generar una variante del vitral de Piscis con planos y textura mate; conservar arte y maqueta vigentes. Guardar PNG, copia JPG de previsualización y prompt. Comparación estática de las dos imágenes más portada con selector inmediato (sin animaciones ni dependencias); comprobar 320/728 px, selección exclusiva y capas visibles. No se extiende al resto de vitrales sin revisar la dirección con Francisco.

Fractura seleccionada (2026-12-08): usar image_gen integrado para extraer el fondo a un PNG nuevo, preservando el original. Derivar a mano una silueta SVG monocroma simplificada, no un trazado falso del raster. Actualizar la cabecera de `familia-vitrales.html` con imagen dimensionada y nombre accesible, sin tocar archivos históricos de comparación. Comprobar alfa por inspección de píxeles, comparar visualmente con el original y revisar 320/728 px, enlace al inicio y foco programático. No cambiar dependencias ni aplicación.

Logo, nueva exploración artística: generar con image_gen integrado cuatro imágenes separadas de direcciones extremas (no más variaciones geométricas del entrelazado rechazado). La referencia de vitral informa solo material/paleta. Conservar raster original y mostrar los cuatro en HTML; simplificación vectorial y favicon se definen después de elegir. La preferencia anterior por geometría SVG directa no limita la exploración artística solicitada.

Logo FF (2026-12-07): geometría SVG original para mantener independencia de tipografías y tamaño. Proponer monograma libre, variantes de color y simplificación para 16–32 px. Mostrar en HTML comparativo a 320/728 px. No sustituir aún el logo de la aplicación ni cambiar la familia de vitrales. Selección final pendiente de Francisco.

Refinamiento 2026-12-07: generar una imagen por motivo nuevo con image_gen, usando el vitral de Piscis como referencia de material y paleta. Guardar PNG y prompts en la exploración, conservar anteriores. Prototipo nuevo con HTML estático para contenido y enlaces de sección, observación de la sección activa y fundido de capas decorativas con GSAP. El movimiento solo cambia fondo, sin ocultar contenido. Simular cambio de contexto para casos sin afirmar que son rutas Astro. Revisión a 320/390/728 px, selección directa, foco, movimiento reducido manual y fallback sin GSAP; navegación Astro y auditoría final quedan para implementación.

Refinamiento posterior: usar las fotos proporcionadas como referencias de identidad y el vitral anterior como referencia de estilo/composición. Generar con image_gen integrado una nueva versión raster; conservar originales y versión previa. Revisar semejanza visible (rizos, lentes, rostro), composición y ausencia de símbolos copiados antes de mostrarla. Registrar referencias y prompt sin incorporar fotografías a la aplicación ni publicarlas.

Iteración posterior autorizada: personaje ilustrado original con image_gen, dos motivos SVG adicionales y simulación separada de fondos por sección y navegación con View Transitions nativas más GSAP. Detalle y fuentes en `figcraft/exploracion/vitrales-direccion.md`. Astro sustituye el destino anterior de implementación; no migrar la aplicación en esta fase. Esta iteración se prueba en HTML: el documento nativo FigCraft anterior conserva su estado.

Nueva iteración autorizada: construir un vitral vectorial original, crear archivo FigCraft independiente con nocturno/claro/móvil y un prototipo HTML con selección de proyectos y GSAP. Los archivos se guardan en `figcraft/exploracion/`; FigCraft escribe primero en su carpeta de agentes y luego se copia una instantánea al proyecto. Los documentos previos se conservan. Verificar encuadre nativo, ancho de 320/390/728 px, cambios de selección y alternativa sin movimiento antes de mostrar el resultado.
