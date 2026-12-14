# SPEC-002 — Identidad, contenido y exploración del portafolio

**Estado:** Approved — exploración en FigCraft autorizada por Francisco el 2026-12-06; la implementación del sitio se realizará después de elegir una propuesta.
**Fecha:** 2026-12-06
**Fuentes internas:** `AGENTS.md`, `DESIGN.md`, `spec.md`, `app/content/portfolio.ts`.

## Resultado buscado

Definir con Francisco qué quiere comunicar, a qué oportunidades quiere acercarse y cómo sus intereses personales pueden orientar el diseño. Ordenar primero la información y explorar después alternativas en FigCraft antes de implementar el sitio.

Esta iniciativa registra las decisiones de contenido y diseño confirmadas durante la conversación y actualiza DESIGN.md cuando corresponde. No cambia las rutas ni implementa la aplicación. Las asignaciones de vitrales y propuestas de montaje se distinguen de selecciones explícitas, como Fractura; las exploraciones históricas no son autorizaciones de publicación.

## Base disponible y asuntos por confirmar

El contenido actual presenta experiencia en sistemas documentales, planificación productiva y optimización de rutas, con responsabilidades backend, full stack y cloud. Incluye formación profesional y certificación Google Cloud. Estos datos proceden del repositorio; se debe confirmar su vigencia antes de publicarlos de nuevo.

Francisco confirmó que busca un rol full stack, crecimiento en frontend y backend y responsabilidad sobre funcionalidades de principio a fin. Disfruta conversar con usuarios, entender procesos, proponer y llevar soluciones a producción. Tiene disponibilidad para trabajar en Santiago. Asumir mayor responsabilidad técnica y ayudar a otros a crecer son aspiraciones, no cargos ni responsabilidades pasadas que deban inventarse.

Francisco confirmó el amarillo, la tipografía y el ritmo de Persona 4, junto con la calma y curiosidad de Kingdom Hearts como influencias. La portada puede ser expresiva y los casos deben ser tranquilos y legibles. Se explorará una identidad original, sin copiar recursos, logos ni menús. Esta instrucción autoriza explorar una evolución de la constelación actual; no elige todavía una identidad final ni modifica `DESIGN.md`.

## Contenido confirmado y autorización de exploración

- MARCOR se revisará al final. Francisco sigue trabajando allí y pidió priorizar sus experiencias anteriores y proyectos personales. La información conversada sobre su proyecto actual es contexto de descubrimiento, no contenido autorizado para publicación. La revisión del contrato y del alcance compartible está pendiente; no se asume autorización por haber descrito el trabajo.
- CyD se conserva como evidencia de backend y cloud.
- En West se separará el MRP adoptado por el cliente de la simulación no entregada. No se asignará estado de finalización, causa de no entrega ni resultado de adopción a la simulación.
- La impresión buscada es que Francisco puede comprender junto a otros un problema poco definido y convertirlo en algo utilizable. Una decisión explicada debe destacar más que una lista de tecnologías.
- Tras revisar el diagnóstico, Francisco pidió pasar la propuesta a FigCraft para explorarla creativamente y luego implementar. Se autoriza crear y guardar bocetos, manteniendo la implementación web para una etapa posterior a la selección.
- Entregables de exploración: tres composiciones de baja fidelidad, tres direcciones visuales con contenido equivalente y sus adaptaciones móviles, más una muestra de lectura de caso. CV y contacto aún no confirmados se identificarán como pendientes y no se simularán enlaces funcionales.

## Selección de proyectos — aclaraciones posteriores de Francisco

Esta sección actualiza la selección inicial. Las propuestas visuales previas que destacaban MARCOR son exploraciones históricas y no representan una selección vigente ni material listo para publicar.

| Proyecto | Contexto confirmado | Tratamiento pendiente o acordado |
| --- | --- | --- |
| Lumoria | Proyecto personal; hay aplicación Flutter local más avanzada que el repositorio remoto | Incluir; motivación y base local confirmadas, sin afirmar una release pública |
| Nava-yt | Proyecto personal de cliente musical en Rust | Incluir como desarrollo en curso; el remoto revisado contiene núcleo de modelos y cola, no una integración completa demostrada |
| Flix Finder | Comparador y seguimiento de precios; origen personal y desafío confirmados | Candidato destacado; precisar mecanismo de extracción y confirmar qué demo compartir |
| Balanceo / famCount | Proyecto personal, base full stack en desarrollo | Candidato; distinguir base implementada de funcionalidades financieras propuestas |
| FichaNet | Colaboración con psicólogos, pausada por falta de tiempo | Caso breve acordado en la sección siguiente |
| crocheSer | Proyecto para ayudar a la pareja de Francisco con sus creaciones | Contar la motivación personal y su fase de especificación; no presentarlo como aplicación terminada |
| Mercadito | Proyecto con el que Francisco aprendía React | Evidencia formativa, con menor protagonismo y sin atribuirle uso comercial |
| Prototipo de rutas | Creado durante su trabajo en West | Revisar dentro de la experiencia laboral, no clasificarlo como proyecto personal |

### Flix Finder — origen y evolución confirmados

**Contexto:** proyecto personal. Francisco buscaba comparar combinaciones de ida y regreso para las visitas de su pareja, con cierta flexibilidad en el día de vuelta, para encontrar una alternativa conveniente. El relato público no necesita revelar rutas ni rutinas concretas.

**Evolución:** a la comparación de opciones se añadió el interés por observar los precios a lo largo del tiempo. Francisco esperaba cambios ligados a la temporalidad y quería identificar cuándo comenzaban para anticiparse al comprar. Esta es la motivación del seguimiento, no una conclusión analítica demostrada.

**Evidencia revisada:** código remoto de comparador React, API Hono/Cloudflare, validaciones, tratamiento de resultados parciales, pruebas escritas y módulos de histórico/analítica con D1. La documentación describe un piloto en staging; no se comprobó su operación actual ni se ejecutaron las pruebas durante la revisión del portafolio.

**Borrador editorial, pendiente de revisión:**

> Flix Finder nació para comparar combinaciones de ida y vuelta con fechas flexibles y facilitar una búsqueda personal de pasajes. Después incorporé seguimiento histórico para observar cómo cambiaban los precios e investigar cuándo convenía anticipar la compra.

**Decisión de producto identificada:** separar dos preguntas: qué combinación resulta conveniente en una consulta y cómo cambia la oferta observada con el tiempo. No atribuir ahorro, una regla estacional, capacidad predictiva ni un momento óptimo de compra sin evidencia que los respalde. Tampoco asumir una relación oficial con FlixBus.

**Desafío confirmado:** Francisco identifica la obtención de datos como la parte más difícil y describe haber recurrido a scraping ante la falta de una API disponible para su proyecto. El código revisado menciona endpoints de FlixBus. Antes de cerrar la explicación técnica se debe verificar el mecanismo concreto: extracción de HTML, consultas a endpoints utilizados por la web o una combinación. No se afirma que FlixBus carezca de APIs en general ni que exista una integración oficial.

**Relato aceptado por Francisco:** necesidad personal de comparar ida/vuelta, evolución hacia seguimiento histórico y dificultad de integración como núcleo del caso. La aceptación del relato no confirma detalles técnicos aún pendientes ni autoriza publicar automáticamente el código privado.

**Texto de trabajo del desafío:**

> La parte más difícil fue obtener la información de los viajes. Al no contar con una API oficial disponible para el proyecto, recurrimos a la extracción de datos de FlixBus para poder comparar las combinaciones de ida y vuelta.

**Pendiente:** precisar el mecanismo de extracción, aprendizajes, evidencia de uso personal y qué demo puede compartirse.

### crocheSer — origen y evolución confirmados

**Contexto:** proyecto personal nacido para ayudar a la pareja de Francisco con sus creaciones de crochet. El repositorio revisado está en fase de especificación y no acredita una aplicación implementada.

**Necesidad inicial:** facilitar la creación de patrones que pudieran realizarse. La factibilidad de un patrón es una intención de producto pendiente de concretar y validar, no una garantía técnica ya conseguida.

**Evolución confirmada:** después apareció la necesidad de almacenar y mostrar los patrones para compartirlos. Más adelante Francisco comenzó a concebirlo como producto con tiers o niveles de acceso. No están confirmados precios, prestaciones por nivel, suscripciones implementadas, usuarios ni ventas.

**Borrador editorial:**

> crocheSer nació para ayudar a mi pareja a crear patrones de crochet que pudieran llevarse a la práctica. La idea creció hacia una herramienta para conservarlos, mostrarlos y compartirlos. Después empecé a explorar cómo convertirla en un producto con distintos niveles de acceso. Actualmente está en fase de definición y especificación.

**Lectura profesional propuesta:** identificación de una necesidad cercana y evolución hacia una propuesta de producto. Mantener separados el problema, el diseño del dominio y las capacidades futuras. No afirmar generación automática, simulación físicamente fiel, validación garantizada de patrones ni una plataforma comercial disponible.

### Balanceo / famCount — motivación confirmada

**Contexto:** proyecto personal de gestión de finanzas, en desarrollo inicial.

**Necesidad expresada por Francisco:** quería gestionar su economía personal y conectarla con la de su pareja y el conjunto familiar. Considera que los objetivos personales siguen existiendo dentro de una familia. Busca integrar de manera coherente gastos personales y familiares para tener una visión integral de los gastos del mes.

**Problema central para el relato:** representar conjuntamente la economía individual y compartida, conservando la distinción entre responsabilidades y objetivos personales y familiares. No asumir reglas de reparto, permisos, privacidad, presupuestos ni automatizaciones que Francisco no haya confirmado.

**Evidencia revisada:** base Rails API y Astro/React, código de autenticación y pruebas escritas. Las rutas financieras y el guardado de movimientos no se demostraron funcionales en la revisión. El planteamiento anterior describe la intención del producto, no capacidades ya entregadas ni resultados de organización o ahorro.

**Borrador editorial:**

> Balanceo nació de mi necesidad de conectar mis finanzas personales con las de mi pareja y nuestra economía familiar. Busco una visión conjunta de los gastos del mes que también permita distinguir los objetivos y gastos de cada persona. El proyecto está en una etapa inicial de desarrollo.

### Nava-yt — motivación confirmada

**Contexto:** proyecto personal en desarrollo para explorar un cliente de YouTube Music en Rust.

**Necesidad confirmada:** Francisco quería dejar de depender de Chromium para escuchar música y buscar un menor consumo de recursos del sistema.

**Elección de Rust:** combina el interés por aprender el lenguaje con el objetivo de controlar mejor los recursos. Francisco también expresó interés por la relevancia que percibe en Rust; no se convierte esa apreciación en una afirmación de mercado ni de dominio profesional del lenguaje.

**Evidencia revisada:** el remoto contiene un workspace Rust con núcleo de canciones, artistas, álbumes y cola de reproducción, además de pruebas escritas. No se verificaron interfaz, reproducción de audio, integración completa con YouTube Music ni mediciones comparativas. No se ejecutaron las pruebas.

**Borrador editorial:**

> Empecé Nava-yt para explorar un cliente musical que me permitiera escuchar YouTube Music sin depender de Chromium. Elegí Rust para aprender el lenguaje mientras trabajaba en el objetivo de reducir el consumo de recursos. Actualmente desarrollo el núcleo de canciones y la cola de reproducción.

**Límites:** el menor consumo es un objetivo pendiente de medir, no un resultado demostrado. El proyecto no se presenta como un cliente terminado, una integración oficial ni evidencia de experiencia profesional en Rust.

### Lumoria — origen y evolución confirmados

**Contexto:** proyecto personal de aprendizaje, actualmente en desarrollo. La evidencia local revisada es más avanzada que la rama principal remota.

**Necesidad expresada por Francisco:** tenía poco tiempo para estudiar y le faltaban una metodología y formatos que lo ayudaran a comprender y recordar contenidos teóricos. El acceso a más información no resolvía esa dificultad por sí solo. El resultado de un examen fue parte del contexto personal conversado; no se incorpora a la propuesta pública sin una decisión explícita suya.

**Evolución de la idea:** comenzó como una herramienta para crear flashcards. Después Francisco amplió el concepto: aprovechar una misma información para construir distintos recursos de estudio, como presentaciones, flujos y evaluaciones, además de extraer información y profundizar en temas concretos. Estas capacidades describen la intención del producto; no se afirman como implementadas ni se presupone un proveedor o una solución de IA.

**Alcance observado en el código local:** aplicación Flutter para Android y Windows, biblioteca local de textos, edición, persistencia SQLite, archivo/restauración y pruebas escritas. No se ejecutaron la aplicación ni las pruebas durante esta revisión del portafolio. La revisión no demuestra que los formatos de estudio o la mejora del aprendizaje estén implementados o validados.

**Borrador editorial, pendiente de revisión:**

> Lumoria nació de una necesidad personal: estudiar con poco tiempo y encontrar una forma de comprender y recordar mejor la teoría. La idea inicial era crear flashcards; después exploré cómo una misma información podía dar lugar a distintos recursos de estudio, como presentaciones, flujos y evaluaciones. Actualmente desarrollo la base del proyecto como una biblioteca local de textos.

**Decisión confirmada por Francisco:** eligió priorizar una base local para reducir la dependencia de elementos externos. También le interesa contar con un motor de comunicación local entre dispositivos que posteriormente pueda reutilizar en otros proyectos. La reutilización es una intención; no se afirma que ya se haya realizado. El alcance y estado de la comunicación entre dispositivos requieren revisar su implementación antes de describirla como funcionalidad disponible. No equiparar biblioteca local, intercambio de archivos y sincronización automática.

**Texto editorial propuesto para esa decisión:**

> Elegí empezar con una base local para reducir dependencias externas. También quería explorar una forma de comunicar mis dispositivos que pudiera aprovechar posteriormente en otros proyectos.

**Profundización futura del caso:** precisar qué mecanismo de comunicación o intercambio existe hoy y cómo se delimitaron las primeras funcionalidades. No afirmar autonomía total, funcionamiento multiplataforma distribuido ni sincronización ya resuelta.

### FichaNet — contenido acordado

**Contexto:** proyecto colaborativo con psicólogos.

**Estado:** prototipo inicial; pausado por falta de tiempo. No está confirmado un lanzamiento, adopción ni validación con usuarios.

**Propósito planteado:** organizar documentos de atenciones, acercar herramientas y recursos a los profesionales, apoyar la organización de sus tiempos y facilitar que consultantes pudieran encontrarlos. Encuadrado y Doctoralia fueron referencias mencionadas por Francisco; no se presenta equivalencia de capacidades.

**Aporte confirmado:** participación en planificación, análisis FODA y exploración de ideas; construcción desde cero de las landing para consultantes y profesionales y avance de una plataforma inicial para profesionales.

**Texto de trabajo aceptado por Francisco:**

> Participé en la planificación de una herramienta para apoyar la organización del trabajo de los profesionales y facilitar su conexión con consultantes. Colaboré en el análisis FODA y la exploración de ideas, y avancé desde cero las landing para ambos públicos y una versión inicial de la plataforma para profesionales. El proyecto quedó pausado por disponibilidad de tiempo.

**Lectura profesional propuesta:** definición de producto y desarrollo frontend en colaboración con profesionales de otra disciplina. Es una interpretación editorial basada en los aportes anteriores, no un cargo ni resultado adicional.

**Límites:** documentación de atenciones, agenda y recomendaciones se describen como alcance propuesto hasta contar con evidencia de implementación. No se afirma automatización, IA, recomendación clínica ni atención de pacientes. No se incorporan nombres, testimonios o datos de consultantes de ejemplo como evidencia de uso real.

## Investigación inicial

Fuentes consultadas el 6 de diciembre de 2026:

1. [GitHub: Using your GitHub profile to enhance your resume](https://github.com/github/docs/blob/main/content/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume.md). Recomienda una presentación profesional y seleccionar proyectos relevantes para la búsqueda laboral, con documentación y código comprensibles. Aplicación propuesta: coherencia entre portafolio, CV, LinkedIn y GitHub, con una selección deliberada de evidencia. No establece que un portafolio asegure entrevistas.
2. [Nielsen Norman Group: 5 Steps to Creating a UX-Design Portfolio](https://www.nngroup.com/articles/ux-design-portfolios/). Describe expectativas de responsables de contratación en UX: lectura fácil de explorar, aporte individual, problema, decisiones y resultados. Su investigación es sobre UX; adaptar esos principios a ingeniería es una propuesta de este trabajo, no un hallazgo específico sobre reclutamiento de software.
3. [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Explica contenido comprensible, organización, enlaces y descubrimiento. Aplicación propuesta: nombre, especialidad y páginas descriptivas, conectadas desde perfiles profesionales. No prometer posiciones en buscadores ni contactos de RRHH.
4. [web.dev: Accessibility](https://web.dev/learn/design/accessibility). Orienta sobre contraste, tamaño de texto, teclado y movimiento reducido. Aplicación propuesta: evaluar estos aspectos desde los bocetos, junto con la claridad visual.

## Propuesta editorial — selección y textos de tarjetas

**Estado:** borrador preparado a petición de Francisco, después de recoger las motivaciones. No es autorización de publicación, visibilidad de repos ni selección visual definitiva.

### Selección inicial de portada

Propuesta: Flix Finder, Lumoria y el caso documental de CyD. Se complementan como evidencia de desarrollo web full stack, proyecto personal local y experiencia profesional backend/cloud. Este orden es una recomendación editorial pendiente de revisión. El contenido laboral requiere comprobar qué puede mostrarse antes de publicar; los nombres de empresas no implican permiso para revelar proyectos internos.

**Flix Finder — Comparar viajes con fechas flexibles**

- Contexto: personal. Estado editorial: en desarrollo; comparador e histórico implementados en el código revisado, operación actual pendiente de verificar.
- Texto: «Lo construí para comparar combinaciones de ida y vuelta en una búsqueda personal de pasajes. Después añadí seguimiento histórico para observar cambios de precio e investigar cuándo anticipar la compra.»
- Entrada al caso: obtención de datos e integración con una fuente externa, conservación de resultados parciales y comparación de opciones. Precisar el mecanismo antes de llamarlo scraping HTML o API oficial.

**Lumoria — Una base local para mi aprendizaje**

- Contexto: personal. Estado editorial: en desarrollo local.
- Texto: «Nació de mi necesidad de estudiar con poco tiempo y encontrar una metodología para comprender y recordar la teoría. Empezó con la idea de crear flashcards y hoy desarrollo su base como una biblioteca local de textos.»
- Entrada al caso: decisión de reducir dependencias externas, alcance actual de persistencia y protección del trabajo del usuario. Otros formatos de estudio y comunicación entre dispositivos se presentan según su estado verificado.

**Modernización documental — Experiencia en CyD**

- Contexto: laboral. Estado según contenido existente: trabajo llevado a producción; no se verifica operación actual en esta fase.
- Texto: «Trabajé en la modernización del backend de una plataforma documental, con migración de datos y procesamiento asíncrono en Google Cloud. El caso explica decisiones para separar operaciones pesadas y mantener una transición gradual.»
- Entrada al caso: una decisión concreta de backend, un diagrama permitido y límites del aporte personal. No mostrar la comparación vaga de despliegues como una métrica.

### Catálogo y casos breves

**FichaNet — Definir una herramienta con psicólogos**

- Contexto: colaborativo. Estado: prototipo inicial pausado por falta de tiempo.
- Texto: «Colaboré con psicólogos en la planificación de una herramienta para apoyar su trabajo. Participé en el análisis FODA y avancé las landing para consultantes y profesionales y una plataforma inicial para profesionales.»

**Nava-yt — Explorar un cliente musical con Rust**

- Contexto: personal y aprendizaje. Estado: núcleo inicial en desarrollo.
- Texto: «Empecé este proyecto para explorar una alternativa a escuchar YouTube Music mediante Chromium. Elegí Rust para aprender el lenguaje y trabajar con el objetivo de reducir el consumo de recursos.»

**Balanceo — Finanzas personales y compartidas**

- Contexto: personal. Estado: desarrollo inicial.
- Texto: «Busco conectar mis finanzas personales con las de mi pareja y nuestra economía familiar, manteniendo la distinción entre objetivos individuales y compartidos y una visión conjunta de los gastos del mes.»

**crocheSer — Dar forma a una herramienta para crear patrones**

- Contexto: personal. Estado: definición y especificación.
- Texto: «Nació para ayudar a mi pareja a crear patrones de crochet realizables. La propuesta creció hacia conservarlos y compartirlos, y después hacia explorar un producto con distintos niveles de acceso.»

**Mercadito — Aprendizaje de React**

- Contexto: formativo. Estado funcional actual pendiente de verificar.
- Texto: «Proyecto de aprendizaje con React y TypeScript, planteado como una tienda de amigurumis con catálogo, filtros, carrito y gestión de productos y órdenes.»

West y el prototipo de rutas se trabajan como experiencia laboral. Separar MRP adoptado, simulación no entregada e interfaz logística, sin atribuir una optimización de rutas al código que solo agrupa órdenes. MARCOR queda para la revisión final y no se añade a esta propuesta.

## Arquitectura de información propuesta para discutir

### Portada

1. **Presentación:** nombre, rol por confirmar, especialidad y tipo de problemas que resuelve. Acceso a proyectos, CV y contacto cuando sus destinos estén confirmados.
2. **Trabajo seleccionado:** dos o tres candidatos, dentro del límite actual de cuatro. Cada uno explica problema, aporte personal, resultado verificable y estado real. La selección combinará experiencia anterior y proyectos personales según su evidencia; el orden final sigue pendiente. MARCOR queda fuera de esta selección por ahora.
3. **Trayectoria resumida:** responsabilidades y experiencia relevante, con acceso al detalle de formación y certificaciones.
4. **Forma de trabajar y perfil:** criterio técnico y motivaciones expresadas por Francisco, sin repetir el CV. Los intereses personales pueden explicar la dirección visual y su relación con el trabajo.
5. **Contacto:** canal directo y enlaces profesionales. Ubicación general, modalidad y disponibilidad solo si Francisco desea publicarlas y confirma su vigencia.

La navegación existente Inicio / Proyectos / Trayectoria / Perfil es el punto de partida. La ubicación del CV y contacto se resolverá durante la exploración; este borrador no crea ni elimina rutas.

### Caso de estudio

Un resumen inicial permite reconocer problema, rol, estado y resultado. Después se profundiza en contexto, alcance propio y colaboración, solución, arquitectura, decisiones, validación y aprendizajes. Para trabajos privados se debe explicar la confidencialidad y usar solo material autorizado.

## Requisitos de descubrimiento y diseño

- **D-001:** confirmar oportunidades objetivo, actividades disfrutadas y preferencias profesionales antes de proponer un nuevo título principal.
- **D-002:** identificar al menos un aporte que Francisco quiera destacar y distinguir hechos, hipótesis y datos pendientes.
- **D-003:** recoger referencias personales y describir qué atrae de cada una: composición, emoción, ritmo, colores, simbolismo u otros aspectos concretos.
- **D-004:** relacionar cada bloque propuesto con una pregunta del visitante y con evidencia o contenido confirmado.
- **D-005:** explorar tres composiciones de baja fidelidad en FigCraft con el mismo contenido; evaluar primero jerarquía y navegación, conforme a `DESIGN.md`.
- **D-006:** mostrar una composición móvil propia y mantener equivalencia textual para exploraciones gráficas. La comprensión y los accesos esenciales no dependerán de animaciones.
- **D-007:** registrar la dirección elegida y sus razones; actualizar las fuentes de verdad aplicables antes de implementar cambios que se aparten de ellas.

## Escenarios de aceptación de esta fase

1. Francisco puede reconocer su intención profesional en la propuesta y corregirla antes de redactar la presentación definitiva.
2. La estructura permite localizar perfil, experiencia, trabajo y contacto sin conocer las referencias culturales del diseño.
3. Las alternativas comparten contenido para poder evaluar su composición; cualquier texto pendiente se identifica como provisional.
4. La selección visual tiene una relación explicable con referencias confirmadas por Francisco y conserva claridad, accesibilidad y rendimiento.
5. La fase termina con contenido acordado, arquitectura de información y una dirección visual seleccionada; la implementación tiene su plan y tareas posteriores.

## Preguntas abiertas

- ¿Qué necesidad personal originó Lumoria, Flix Finder y los demás candidatos, y qué decisión de cada uno quiere destacar?
- ¿Qué evidencias o demos pueden compartirse y qué funcionalidades operan hoy?
- ¿Qué modalidades, ubicación general, idiomas y disponibilidad desea hacer visibles?
- ¿Qué CV, correo, capturas y evidencias están vigentes y autorizados para publicación?

## Fuera del alcance actual

Implementación React/CSS, cambios de rutas o dependencias, publicación, identidad final y afirmaciones profesionales nuevas sin confirmar. No se modifica el archivo FigCraft hasta comenzar la exploración correspondiente.

## Exploración posterior — atmósfera de Kingdom Hearts

### Iteración autorizada: fondo, personaje y navegación

Primera versión completa solicitada por Francisco (2026-12-09), tras aceptar el borde de papiro: montar prototipo navegable integral con Inicio, Proyectos, Trayectoria, Perfil, Contacto y relatos de proyectos personales/experiencia anterior según contenido confirmado. Fractura, cuatro poses pictóricas, papel material y Tinta cálida provisional componen esta primera prueba. Navegación semántica, estados reales, foco, movimiento reducido y fallback; no inventar capturas, métricas, demos o contactos. MARCOR sigue fuera. No migrar aún la aplicación: el prototipo completo permite ajustar la distribución y su alcance; la migración Astro requiere especificación propia. Debe poder recorrerse sin animaciones y sin GSAP; sin JavaScript se conserva lectura lineal. Registros de pendientes fuera de los relatos, sin interrumpir los flujos.

Corrección posterior de Francisco: los bordes geométricos no logran lo buscado; pide mejorarlos como papiro. Sustituir la filigrana del papel por textura material original con fibras, irregularidades y pliegues suaves; preservar centro limpio, contenido y controles. Autoriza esta exploración material por sobre la interpretación anterior de borde editorial geométrico. Generar asset propio con transparencia, no usar un recurso de franquicia. Probar adaptación a hoja larga y móvil sin interferir con foco, apertura o movimiento reducido. No publicar ni cambiar la aplicación.

Refinamiento solicitado del boceto vitral/papel: añadir diseño en los bordes. Explorar marco editorial fino, esquinas originales y detalles geométricos relacionados con el vitral; concentrar ornamento en márgenes sin invadir lectura, controles o foco. SVG decorativo oculto para tecnología asistiva, sin recursos externos nuevos ni animación ambiental. Mantener contenido, abrir/regresar, movimiento reducido y fallback. Verificar encuadre de capítulo y hoja a 320/728 px. Es refinamiento del boceto, sin publicación ni migración.

Boceto solicitado: vitral + papel editorial para Lumoria. Crear una prueba interactiva separada donde Ámbar abre un capítulo y se desplaza al entrar una hoja marfil con contexto, decisión y alcance confirmado. Evitar rollos, bordes quemados, sellos y una recreación medieval literal. GSAP anima solo el cambio de composición, sin intro automática ni bloqueo de lectura; control explícito sin movimiento y prefers-reduced-motion. Incluir regreso al vitral con foco restaurado. Mantener lectura sin JavaScript. No implementar navegación Astro real ni publicar, no elegir automáticamente Tinta cálida como paleta definitiva.

Francisco pidió cambiar un poco la paleta de la página. Preparar una comparación separada sobre los layouts actuales, conservando imágenes y contenido: tinta cálida, verde profundo y marfil, con opción de comparar la paleta nocturna anterior. Aplicar tokens a superficies, texto, acciones, bordes y lectura; comprobar contraste de combinaciones de texto/control y responsive. No seleccionar automáticamente una paleta final ni cambiar la aplicación. No regenerar ni recolorear los vitrales.

Búsqueda de layouts solicitada: investigar referencias web actuales y primarias para resaltar el arte sin perder claridad profesional. Reunir fuentes y capturas publicadas por sus autores, con atribución y solo para revisión; no incorporarlas como assets del portafolio. Proponer composiciones originales para Inicio, Proyectos y caso de estudio, distinguiendo observaciones de referencias de adaptaciones propias. Mostrar prueba separada con arte existente, sin generar más imágenes ni publicar. Capturas de producto pendientes deben rotularse como tales, no simular evidencia.

Curaduría solicitada por Francisco: organizar todas las exploraciones y evaluar qué usar, mejorar y descartar. Crear catálogo completo de archivos, índice de acceso y tablero visual con clasificación justificada. Distinguir selección explícita (Fractura), familia que gustó (cuatro poses), asignaciones de sección propuestas y rechazos explícitos. No borrar ni mover originales: conservar rutas, comparativas y prompts. Consolidar decisiones vigentes en DESIGN.md y registrar pendientes; no convertir recomendaciones de montaje en aprobaciones de implementación/publicación. El arte no sustituye capturas ni evidencia técnica.

Francisco pidió cuatro opciones pictóricas adicionales variando pose y colores. Crear estudios originales separados: lectura cálida, figura de pie en verdes, construcción en rojos y contemplación en azules. Conservar identidad estilizada (rizos/lentes), marco circular, textura de pintura y referencia artística de Piscis; las escenas son metáforas, no información biográfica. Mostrar comparación de cuatro PNG, conservar versiones previas, sin sustituir maqueta, marca ni publicación. La elección de pose/paleta sigue pendiente.

Exploración solicitada a partir de Dragon Age: Inquisition (2026-12-08): mostrar cómo quedaría una dirección más pictórica y simbólica sobre el vitral de Francisco. Crear variante original con formas más planas, silueta fuerte, textura de pintura y vidrio, conservando personaje, pose, Piscis y paleta. Sin copiar ilustraciones ni recursos del juego. Comparar con el vitral actual y probar portada separada; Fractura sigue elegida. No sustituir la maqueta vigente ni publicar. Las diferencias e interpretación del artista generativo se revisan con Francisco antes de extender a más secciones.

Selección final de dirección de logo confirmada por Francisco: **Fractura**, no Umbral de papel. Aprobación posterior «dale» (2026-12-08): preparar PNG con fondo transparente, variante simplificada para tamaños pequeños e integrar la firma en la cabecera de la maqueta de vitrales. Conservar las cuatro propuestas originales. Alcance: diseño exploratorio y assets, sin migrar ni publicar la aplicación. Mantener el arte elegido; no rediseñar su composición al retirar el fondo. La variante pequeña conserva la silueta F y elimina paisaje/fragmentos finos. Verificar canal alfa, encuadre, navegación, foco y responsive de la maqueta; favicon real pendiente de implementación.

Nueva dirección de logo: Francisco rechazó los cuatro entrelazados; le gustaba el conjunto de Travesía, no especialmente las letras. Pidió explorar extremos y recursos artísticos, incluidos vitrales; permite una sola F si el resultado funciona. Esta instrucción reemplaza el requisito de dos F para esta exploración. Crear cuatro estudios raster originales: vidrio fragmentado, pincelada, papel recortado e hilo de luz. Priorizar composición y personalidad; no declararlos aún logos finales ni reproducibles a 16 px. Conservar anteriores, registrar prompts y mostrar comparación. Sin integración ni publicación.

Francisco seleccionó Travesía como dirección preferida del logo y pidió cuatro variantes adicionales mezclando las F. Conservar inclinación, recorrido y atmósfera; explorar unión, cruce, encaje y trazo continuo con SVG originales. Mostrar cuatro opciones sin reemplazar la anterior ni integrar a la aplicación. La variante final sigue pendiente de selección.

Refinamiento de logo solicitado: presentar tres alternativas FF con mayor relación emocional con Kingdom Hearts (luz, viaje y vitral), sin reproducir logo, tipografía, llave, corona, corazón o recursos oficiales. Crear SVG originales y comparación visual; conservar propuesta previa y no integrar al sitio hasta selección.

Logo solicitado el 2026-12-07: crear un monograma original con las iniciales FF, compatible con la familia de vitrales. Entregar SVG con fondo transparente, versión monocroma y variante simplificada para tamaños pequeños, junto a una muestra visual. Priorizar lectura de ambas F y autonomía respecto al vitral; no usar símbolos de franquicias. Es propuesta exploratoria pendiente de selección, sin sustituir marca en la aplicación ni publicar.

Iteración 2026-12-07 solicitada: refinar el diseño y crear una familia de vitrales con transiciones. Propuesta exploratoria: Inicio (Piscis aprobado), Proyectos (taller), Trayectoria (camino por etapas), Contacto (encuentro), caso Lumoria (biblioteca) y caso Flix Finder (rutas de viaje). Perfil breve integrado en Inicio/Trayectoria, sin ruta independiente nueva. Crear cinco PNG nuevos con marco, paleta y textura comunes; motivos metafóricos, sin presentarlos como capturas del producto o hitos biográficos. Prototipo aislado con GSAP, selección directa, desplazamiento natural y cambio de motivo por sección; sin parallax móvil, alternativa sin movimiento y lectura sin JavaScript. No migrar la aplicación ni publicar. Verificar selección, foco, ancho móvil, fallback y cambios rápidos; registrar limitaciones reales.

Francisco aprobó visualmente la versión `vitral-francisco-v2-pintado.png` y pidió sustituir únicamente la constelación por Piscis. Conservar personaje, pintura, paisaje y marco; generar versión nueva sin reemplazar las anteriores. Esta aprobación corresponde al arte exploratorio, no a publicación ni migración.

Corrección de Francisco tras ver el personaje basado en fotos: priorizar el lenguaje del primer vitral, con pintura y vidrio; no hace falta acercarse tanto a su cara. Recuperar composición y paisaje iniciales, rostro simplificado y personalización sutil con rizos y lentes. Esta decisión reemplaza la prioridad anterior de parecido facial; conservar las versiones como exploraciones, sin publicar.

Actualización autorizada por Francisco (2026-12-06): crear una versión del personaje basada en sus fotografías de referencia de la carpeta local `Mis Fotos`, que reemplaza la condición anterior de personaje ficticio sin parecido. Conservar el estilo de vitral que le gustó. Referencias personales confirmadas: videojuegos, tecnología, anime y culturas hispana y asiática, especialmente japonesa. Son influencias visuales, no afirmaciones sobre ascendencia. No publicar originales ni modificar sus fotos. Crear un PNG nuevo sin reemplazar la exploración anterior y registrar el prompt. La semejanza y la mezcla de motivos quedan pendientes de revisión de Francisco.

Francisco solicitó vitrales de fondo que se desplacen suavemente al recorrer la página, motivos por sección y página, y un personaje original. Eligió Astro como destino futuro, con View Transitions y GSAP. Esta elección reemplaza las referencias anteriores a implementar esta exploración en React; no inicia la migración. El personaje es un estudio ficticio, no un retrato ni un personaje existente. La simulación HTML separada no equivale a rutas Astro implementadas. La propuesta técnica y límites quedan en `figcraft/exploracion/vitrales-direccion.md`. Móvil sin parallax; movimiento reducido sin deriva ni viajes; contenido siempre legible. Arquitectura de migración, dependencias y navegación real requieren especificación y plan posteriores.

Francisco pidió explorar específicamente una dirección inspirada en Kingdom Hearts después de completar el origen de sus proyectos. La exploración usa profundidad, luz, calma y conexiones, con un vitral geométrico original asociado a la selección editorial actual. No reutiliza imágenes, personajes, menús, música, logos ni símbolos distintivos de la franquicia.

- Preparar una composición nocturna, una variante clara y una adaptación móvil en un documento FigCraft nuevo, conservando las propuestas anteriores.
- Explorar un título serif de lectura abierta junto a una sans legible; es una excepción exploratoria al repertorio tipográfico actual, no un cambio aprobado de `DESIGN.md`.
- Mostrar Francisco Fuentes y Full Stack Engineer de inmediato; conservar navegación con nombres profesionales.
- Selección de trabajo propuesta: Flix Finder, Lumoria y experiencia documental previa, con estados explícitos. MARCOR queda fuera. La mención laboral sigue siendo borrador, no autorización de divulgación de material interno.
- Crear los motivos como vectores editables: rutas, páginas y módulos. La ilustración debe acompañar al proyecto seleccionado y tener alternativa textual.
- Prototipo HTML separado con GSAP 3.15.0: transición breve al seleccionar proyecto, sin reproducción continua ni contenido condicionado a una animación. Controles nativos, foco visible y movimiento reducido.
- No simular una descarga de CV ni enlaces a repos privados como si fueran públicos. Usar únicamente destinos confirmados, como LinkedIn y GitHub, y mantener los pendientes en notas de diseño.
- No se modifica ni publica la aplicación React durante esta fase.

## Revisión de exploración — movimiento con GSAP

Francisco consideró las primeras propuestas demasiado genéricas y pidió aprovechar GSAP. Se realizó una exploración interactiva separada del sitio, con GSAP 3.15.0 mediante CDN fijado; no se agregó una dependencia de producción ni se publicó. Esa exploración usó MARCOR antes de la revisión editorial y de confidencialidad. Se conserva como antecedente técnico, no como contenido aprobado. La siguiente dirección debe partir de la selección actualizada de proyectos y del relato profesional.

- El movimiento debe comunicar esa transición; no consistir únicamente en entradas de texto.
- La información profesional y el acceso a la evidencia aparecen sin esperar animaciones.
- Las escenas se pueden seleccionar con botones y teclado; la reproducción se inicia por acción del visitante y se puede detener.
- Se respeta movimiento reducido y se ofrece un control explícito para desactivarlo.
- Sin GSAP o sin JavaScript el contenido y los enlaces siguen disponibles.
- La implementación en React queda para después de revisar esta nueva dirección.
