// Fuente revisada: figcraft/primera-version/contenido.json (SPEC-002). No agregar experiencia, métricas ni estados sin revisión de Francisco.
import type { ArtName } from '../ui/vitrales'

export type CaseCategory = 'personal' | 'colaborativo' | 'laboral'
// 'unverified' y 'mixed' son estados de revisión editorial, no estados profesionales confirmados.
export type CaseStatus = 'planned' | 'in-progress' | 'completed' | 'archived' | 'unverified' | 'mixed'

export interface CaseSection {
  /** Nota al margen; por defecto, la etiqueta genérica de su posición. */
  label?: string
  title: string
  body: string
  /** Pasos de un proceso, en orden; se dibujan como un flujo después del cuerpo (SPEC-006 R8). */
  steps?: { title: string; body: string }[]
  /** Resultado de un trabajo dentro de un caso con varios (SPEC-006 R10). Solo con un resultado revisado. */
  outcome?: CaseOutcome
}

export interface CaseOutcome {
  /** Nombre corto del trabajo. */
  work: string
  label: string
  tone: 'adopted' | 'stopped' | 'pending'
}

export interface PortfolioCase {
  slug: string
  name: string
  category: CaseCategory
  label: string
  status: CaseStatus
  art: ArtName
  question: string
  subtitle: string
  role: string
  /** Solo con una fecha confirmada por Francisco. */
  period?: string
  stack: string[]
  decision: string
  /** Aportes concretos revisados por Francisco. Sin ellos no se muestra «Lo que hice». */
  contributions?: string[]
  sections: CaseSection[]
  limit: string
}

export const profile = {
  name: "Francisco Fuentes",
  role: "Full Stack Engineer",
  stack: [
    "TypeScript",
    "React",
    "Python"
  ],
  github: "https://github.com/francisss-s",
  linkedin: "https://www.linkedin.com/in/francisco-alejandro-fuentes-soto/"
} as const

export const home = {
  claim: "Comprender el problema también es parte de construir.",
  intro: "Desarrollador full stack con experiencia en backend, cloud y agentes de IA. Me gusta entender cómo trabajan las personas y convertir ese contexto en soluciones que puedan usar.",
  facts: [
    {
      label: "Busco",
      lines: ["Un rol full stack, frontend y backend, con funcionalidades de principio a fin"]
    },
    {
      label: "Experiencia",
      lines: ["Desarrollo Informático en MARCOR","Backend Developer en CyD Tecnología","Ingeniero de Software en West Ingeniería"]
    },
    {
      label: "Stack",
      lines: ["TypeScript · Next.js · NestJS · React · Python · Google Cloud · Agentes de IA"]
    },
    {
      label: "Formación",
      lines: ["Ingeniería Civil en Informática, U. Austral de Chile","Google Cloud Associate Cloud Engineer"]
    }
  ],
  experience: [
    {
      case: "marcor",
      role: "MARCOR · Desarrollo Informático",
      title: "Sistemas internos a la medida, con agentes de IA.",
      text: "Construí el backend, el frontend y los agentes de un sistema de bodega que reemplazó un proceso manual entre cuatro roles, y desarrollo herramientas para organizar proyectos y medir el trabajo de agentes de IA.",
      stack: [
        "Next.js",
        "NestJS",
        "Python",
        "Agentes de IA"
      ]
    },
    {
      case: "modernizacion-documental",
      role: "CyD Tecnología · Backend Developer",
      title: "Modernización del backend de una plataforma documental, llevada a producción.",
      text: "Fui el único backend de la migración desde Firebase a NestJS, MongoDB y Google Cloud, y saqué las descargas masivas del API principal con Cloud Tasks y Cloud Run Jobs.",
      stack: [
        "TypeScript",
        "NestJS",
        "MongoDB",
        "Google Cloud"
      ]
    },
    {
      case: "west",
      role: "West Ingeniería · Ingeniero de Software",
      title: "Un MRP de planificación productiva, adoptado por una cervecería.",
      text: "Como referente técnico, replanteé la solución con el cliente y coordiné el desarrollo de un MRP para planificar materiales e inventario.",
      stack: [
        "Oracle PL/SQL",
        "Python",
        "OR-Tools"
      ]
    }
  ],
  // Mismo título y resumen que en Proyectos y en el caso: un proyecto se nombra igual en todo el sitio.
  stories: [{ case: "lumoria" }, { case: "flix-finder" }],
  closing: "¿Qué problema podemos entender juntos?"
} as const

export const cases: readonly PortfolioCase[] = [
  {
    slug: "lumoria",
    name: "Lumoria",
    category: "personal",
    label: "En desarrollo local",
    status: "in-progress",
    art: "lumoria",
    question: "Tener información no era suficiente.",
    subtitle: "Una base propia para encontrar una forma de estudiar.",
    role: "Proyecto personal",
    stack: [
      "Flutter",
      "Dart",
      "SQLite"
    ],
    decision: "Empezar por una biblioteca local antes de ampliar los formatos.",
    sections: [
      {
        title: "El punto de partida",
        body: "Tenía poco tiempo para estudiar y me faltaban una metodología y formatos que me ayudaran a comprender y recordar la teoría. Reunir más información no resolvía por sí solo esa dificultad."
      },
      {
        title: "La idea fue creciendo",
        body: "Comencé pensando en flashcards. Después apareció la posibilidad de aprovechar una misma información para construir presentaciones, flujos o evaluaciones y profundizar en lo que necesitara."
      },
      {
        title: "Una base local",
        body: "Elegí reducir la dependencia de servicios externos y desarrollar una biblioteca local de textos. También me interesa explorar comunicación local entre dispositivos para reutilizar esa base en otros proyectos."
      },
      {
        title: "Lo que existe y lo que sigue",
        body: "El código local revisado incluye biblioteca, edición, persistencia y archivo/restauración de textos. Los formatos de estudio y la comunicación entre dispositivos son líneas de desarrollo; no se presentan aquí como capacidades terminadas."
      }
    ],
    limit: "No hay una release pública confirmada. Las capturas y la validación reproducible se incorporarán al cerrar el caso."
  },
  {
    slug: "flix-finder",
    name: "Flix Finder",
    category: "personal",
    label: "En desarrollo",
    status: "in-progress",
    art: "flix",
    question: "Encontrar una buena combinación para vernos.",
    subtitle: "Comparar viajes con fechas flexibles y observar cambios de precio.",
    role: "Proyecto personal",
    stack: [
      "React",
      "Hono",
      "Cloudflare",
      "D1"
    ],
    decision: "Separar qué viaje conviene comparar de cómo cambia su precio con el tiempo.",
    sections: [
      {
        title: "Una búsqueda cercana",
        body: "Quería comparar combinaciones de ida y vuelta para las visitas de mi pareja, con flexibilidad en el día de regreso. Esa necesidad personal dio origen al comparador."
      },
      {
        title: "Dos preguntas distintas",
        body: "A la comparación de viajes se añadió el interés por observar precios a lo largo del tiempo. Quería reconocer cuándo comenzaban los cambios por temporada para anticiparme al comprar."
      },
      {
        title: "Conseguir los datos",
        body: "La obtención de información fue el desafío principal. Para el proyecto recurrimos a extracción de datos de FlixBus. La explicación técnica final debe distinguir las consultas a endpoints de una eventual extracción de HTML; no se trata de una integración oficial confirmada."
      },
      {
        title: "Lo que puedo demostrar",
        body: "El código revisado contiene comparador, tratamiento de resultados parciales, validaciones y módulos de histórico. Su operación actual y la demo compartible siguen por verificar. No afirmo ahorro medido, predicción de precios ni un momento óptimo de compra."
      }
    ],
    limit: "Repositorio privado. No hay demo pública confirmada para enlazar desde este prototipo."
  },
  {
    slug: "nava-yt",
    name: "Nava-yt",
    category: "personal",
    label: "Núcleo en desarrollo",
    status: "in-progress",
    art: "nava",
    question: "Escuchar música sin depender de Chromium.",
    subtitle: "Aprender Rust trabajando sobre una necesidad propia.",
    role: "Proyecto personal y aprendizaje",
    stack: [
      "Rust"
    ],
    decision: "Explorar un núcleo propio y aprender a controlar mejor sus recursos.",
    sections: [
      {
        title: "La motivación",
        body: "Quería una alternativa para escuchar YouTube Music sin depender de Chromium y trabajar con el objetivo de reducir el consumo de recursos del sistema."
      },
      {
        title: "Por qué Rust",
        body: "La elección combina el aprendizaje del lenguaje con el interés por controlar los recursos. Es una exploración personal, no una afirmación de experiencia profesional consolidada en Rust."
      },
      {
        title: "El recorte actual",
        body: "El repositorio revisado contiene modelos de canciones, artistas y álbumes, junto con una cola de reproducción y pruebas escritas. No se verificaron interfaz, reproducción de audio ni integración completa."
      },
      {
        title: "El siguiente contraste",
        body: "El menor consumo sigue siendo una hipótesis de producto que necesita mediciones. No lo presento como un resultado ya conseguido."
      }
    ],
    limit: "Cliente en desarrollo; no se presenta como producto terminado ni integración oficial."
  },
  {
    slug: "balanceo",
    name: "Balanceo",
    category: "personal",
    label: "Desarrollo inicial",
    status: "in-progress",
    art: "balanceo",
    question: "Lo compartido también necesita espacio para lo personal.",
    subtitle: "Conectar finanzas individuales, de pareja y familiares.",
    role: "Proyecto personal",
    stack: [
      "Rails API",
      "Astro",
      "React"
    ],
    decision: "Distinguir objetivos individuales sin perder la visión conjunta del mes.",
    sections: [
      {
        title: "La necesidad",
        body: "Buscaba una aplicación para mi economía personal que también pudiera conectarse con la de mi pareja y nuestra economía familiar."
      },
      {
        title: "El criterio",
        body: "Los objetivos personales siguen existiendo dentro de una familia. Quiero integrar gastos compartidos e individuales de manera coherente para entender qué ocurre durante el mes."
      },
      {
        title: "El estado actual",
        body: "La revisión del código muestra una base full stack y autenticación inicial. Las funciones financieras y el guardado de movimientos no se demostraron operativos en la revisión."
      },
      {
        title: "Qué falta definir",
        body: "Reglas de reparto, permisos, presupuestos y automatizaciones requieren decisiones explícitas. La visión de producto no se convierte en una lista de funciones terminadas."
      }
    ],
    limit: "Etapa inicial. No se atribuyen mejoras de ahorro u organización financiera sin validación."
  },
  {
    slug: "fichanet",
    name: "FichaNet",
    category: "colaborativo",
    label: "Prototipo pausado",
    status: "archived",
    art: "fichanet",
    question: "Entender una herramienta con quienes la iban a usar.",
    subtitle: "Planificación y desarrollo inicial junto a psicólogos.",
    role: "Planificación y desarrollo en equipo",
    stack: [],
    decision: "Definir el producto y sus dos públicos antes de ampliar la plataforma.",
    sections: [
      {
        title: "La propuesta",
        body: "Buscábamos apoyar la organización del trabajo de psicólogos: documentos de atenciones, recursos para profesionales, tiempos y conexión con consultantes. Eran objetivos del producto, no capacidades completas."
      },
      {
        title: "Mi aporte",
        body: "Participé en la planificación, análisis FODA y exploración de ideas. Construí desde cero las landing para consultantes y profesionales y avancé una plataforma inicial para estos últimos."
      },
      {
        title: "Dónde quedó",
        body: "El proyecto quedó pausado por disponibilidad de tiempo. No hay lanzamiento, adopción ni validación con usuarios confirmados."
      },
      {
        title: "El límite del relato",
        body: "El valor de este caso está en definir y construir con profesionales de otra disciplina. No se presenta como software clínico terminado ni como un sistema de recomendaciones clínicas validado."
      }
    ],
    limit: "Sin información de pacientes, testimonios ni datos clínicos. Pausa del proyecto, no una afirmación sobre el estado del repositorio."
  },
  {
    slug: "crocheser",
    name: "crocheSer",
    category: "personal",
    label: "En definición",
    status: "planned",
    art: "crocheser",
    question: "De una creación cercana a una idea de producto.",
    subtitle: "Ayudar a mi pareja a crear y compartir patrones de crochet.",
    role: "Exploración de producto",
    stack: [],
    decision: "Separar creación, conservación y compartición antes de definir niveles de acceso.",
    sections: [
      {
        title: "El origen",
        body: "Quería facilitar a mi pareja la creación de patrones que pudieran llevarse a la práctica. Después apareció la necesidad de almacenarlos y mostrarlos para compartir."
      },
      {
        title: "Cómo creció",
        body: "Empecé a imaginar el proyecto como producto, con distintos niveles de acceso. Esa visión todavía necesita definir capacidades, límites y una validación concreta."
      },
      {
        title: "El estado",
        body: "El trabajo revisado está en fase de definición y especificación. No se acredita una aplicación implementada ni un negocio operativo."
      },
      {
        title: "Qué no doy por resuelto",
        body: "No afirmo generación automática de patrones, validación garantizada de su factibilidad, suscripciones, clientes o ventas."
      }
    ],
    limit: "Propuesta en definición; el relato muestra cómo una necesidad cercana evoluciona hacia un producto."
  },
  {
    slug: "mercadito",
    name: "Mercadito",
    category: "personal",
    label: "Proyecto de aprendizaje",
    status: "unverified",
    art: "mercadito",
    question: "Aprender React construyendo una tienda.",
    subtitle: "Un proyecto formativo de amigurumis.",
    role: "Aprendizaje de React y TypeScript",
    stack: [
      "React",
      "TypeScript"
    ],
    decision: "Aprender sobre una experiencia concreta de catálogo, carrito y órdenes.",
    sections: [
      {
        title: "El contexto",
        body: "Mercadito fue un proyecto con el que estaba aprendiendo React. Lo planteé como una tienda de amigurumis para trabajar con una experiencia reconocible."
      },
      {
        title: "El código revisado",
        body: "La revisión identifica catálogo, filtros, carrito y código de gestión de productos y órdenes. La operación actual no se verificó en esta fase."
      },
      {
        title: "Cómo lo ubico",
        body: "Lo conservo como evidencia formativa y de evolución. No lo presento como negocio adoptado ni le doy el mismo peso que a una experiencia profesional o un producto validado."
      }
    ],
    limit: "Estado funcional actual por revisar; no se atribuye uso comercial."
  },
  {
    slug: "marcor",
    name: "MARCOR",
    category: "laboral",
    label: "Experiencia actual",
    status: "in-progress",
    art: "marcor",
    question: "Sistemas internos a la medida, con agentes de IA.",
    subtitle: "Desarrollo full stack de sistemas para la empresa, desde el backend hasta los agentes.",
    role: "Desarrollo Informático",
    period: "Desde octubre de 2026",
    stack: [
      "Next.js",
      "NestJS",
      "Python",
      "Agentes de IA",
      "Dokploy",
      "Claude",
      "Codex"
    ],
    decision: "Seguir cómo se usa cada sistema para decidir qué integrar después.",
    contributions: [
      "Backend, frontend y agentes de un sistema de bodega que lleva a una aplicación un proceso que antes se hacía a mano, entre cuatro roles.",
      "Seguimiento del uso del sistema para integrar las herramientas que necesitan quienes lo ocupan.",
      "Herramientas internas para organizar proyectos, con vistas kanban y Gantt.",
      "Agentes que miden el desarrollo con IA y documentan cómo evoluciona cada proyecto.",
      "Un sistema de control para gestionar y medir los agentes del equipo, en construcción."
    ],
    sections: [
      {
        label: "Contexto",
        title: "Sistemas a solicitud",
        body: "En MARCOR creamos sistemas a solicitud de la empresa. Trabajamos con Next.js, NestJS y Python, desplegamos con Dokploy y usamos agentes de IA dentro de los sistemas y en el propio desarrollo, con herramientas como Claude, Codex, T3 Code y OpenClaw."
      },
      {
        label: "Bodega",
        title: "Del pedido de obra a la salida de materiales",
        body: "Antes no había un sistema: el proceso se llevaba de forma manual. Me encargué del sistema de bodega que lo ordena; construí el backend, el frontend y sus agentes, y sigo de cerca cómo lo usan para integrar las herramientas que necesitan. Cada solicitud de materiales pasa por cuatro roles:",
        steps: [
          { title: "Oficina Técnica", body: "Define las partidas de cada obra y, para cada partida, genera las solicitudes de los materiales que necesita." },
          { title: "Adquisiciones", body: "Revisa si hay stock en bodega. Si no lo hay, cotiza y compra; la compra se aprueba fuera del sistema y se adjunta la orden de compra firmada." },
          { title: "Bodega Central", body: "Con la compra registrada, espera la recepción. Mantiene el inventario, recibe materiales y los envía a obra." },
          { title: "Bodega de Obra", body: "Recibe materiales desde Bodega Central o desde la compra, y registra las salidas a la obra para llevar el control de lo que se usa." }
        ]
      },
      {
        label: "Herramientas",
        title: "Organizar y documentar el trabajo",
        body: "Para uso interno creé un conjunto de herramientas que organiza los proyectos y genera vistas kanban y Gantt. También permite gestionar agentes que miden el desarrollo con IA, ver cómo trabajan y documentar la evolución de cada proyecto a lo largo del tiempo."
      },
      {
        label: "En construcción",
        title: "Control de agentes e infraestructura local",
        body: "Estoy construyendo un sistema de control para gestionar, controlar y medir los distintos agentes que usamos. Además, el equipo está montando una infraestructura con un NAS y un servidor de IA local."
      }
    ],
    limit: "Caso contado a grandes rasgos: nombra los roles del flujo de bodega, pero no incluye nombres de sistemas internos, datos, pantallas ni métricas de la empresa."
  },
  {
    // Fuente: perfil maestro de postulaciones y LinkedIn de Francisco (SPEC-008, 2026-12-14).
    // Sin nombres internos: «plataforma documental», no el nombre del sistema.
    slug: "modernizacion-documental",
    name: "CyD Tecnología",
    category: "laboral",
    label: "Experiencia previa · en producción",
    status: "completed",
    art: "modernizacion",
    question: "Migrar un backend en producción sin detener a quienes lo usan.",
    subtitle: "Único backend de la modernización de una plataforma documental, de Firebase a NestJS, MongoDB y Google Cloud.",
    role: "Backend Developer",
    period: "De diciembre de 2025 a mayo de 2026",
    stack: [
      "TypeScript",
      "NestJS",
      "MongoDB",
      "Google Cloud",
      "Cloud Run Jobs",
      "Cloud Tasks",
      "Cloud Storage",
      "Docker",
      "GitLab CI/CD",
      "Jest"
    ],
    decision: "Medir qué rompía las descargas grandes antes de decidir dónde ejecutarlas.",
    contributions: [
      "Único backend de la migración: arquitectura y desarrollo completo del nuevo backend en NestJS.",
      "Modelos de datos en MongoDB y herramientas para migrar los datos desde Firestore y los documentos desde Google Drive.",
      "Endpoints y lógica de negocio para correspondencia, adjuntos, cargos y gestión documental, con paginación reutilizable y filtros resueltos en el backend.",
      "Flujo asíncrono de descargas masivas con Cloud Tasks y Cloud Run Jobs, validado en producción.",
      "Pruebas E2E por módulo y de integración con Jest y MongoDB, documentación Swagger/OpenAPI y monitoreo de errores con Sentry.",
      "Pipelines de GitLab CI/CD con caché e imágenes actualizadas: el despliegue habitual pasó a tomar menos de la mitad del tiempo.",
      "Apoyo en el frontend con Next.js y en un sistema interno de gestión de desempeño."
    ],
    sections: [
      {
        label: "Contexto",
        title: "Una plataforma lenta, cara y difícil de operar",
        body: "La plataforma servía para enviar y recibir correspondencia, gestionar adjuntos y administrar los archivos de distintos proyectos. Funcionaba sobre Firebase/Firestore y Google Drive, y tenía problemas de lentitud, de carga de archivos y de costos. Fui el único backend de su modernización: diseñé y construí el nuevo backend en NestJS con MongoDB y Cloud Storage, mientras el equipo frontend la modernizaba en paralelo con Next.js."
      },
      {
        label: "Migración",
        title: "Cambiar el backend sin detener la operación",
        body: "Construí herramientas para llevar los datos de Firestore a MongoDB y los documentos de Google Drive a Cloud Storage, conservando la estructura que conocían los usuarios. La migración fue gradual:",
        steps: [
          { title: "Herramientas", body: "Scripts que migran datos y documentos y conservan su estructura lógica." },
          { title: "Ambiente de pruebas", body: "La migración se validó completa en test antes de tocar producción." },
          { title: "Por unidades", body: "En producción se migró de forma progresiva, una unidad documental a la vez." },
          { title: "Fuera de horario punta", body: "Los cambios se ejecutaron fuera del horario de mayor uso para reducir el impacto." }
        ]
      },
      {
        label: "Descargas masivas",
        title: "Medir antes de decidir",
        body: "En pruebas con descargas grandes, el backend se reiniciaba. Con las métricas de Google Cloud vi que CPU y memoria subían hasta el límite de los pods. Propuse sacar ese trabajo del API principal: Cloud Tasks encola cada descarga y un Cloud Run Job la procesa, con estados, polling controlado, manejo de errores, idempotencia y archivos temporales en Cloud Storage. Elegí Cloud Run Jobs por su costo para la carga esperada. El equipo aprobó probarlo; lo implementé y validé en desarrollo, pruebas y producción, y las descargas se completan sin interrumpir el API."
      },
      {
        label: "Calidad y despliegue",
        title: "Pruebas, errores visibles y despliegues más rápidos",
        body: "El nuevo backend tiene pruebas E2E por módulo y de integración con Jest y MongoDB, documentación Swagger/OpenAPI y Sentry para ver los errores. En GitLab CI/CD actualicé dependencias y la imagen base de Node.js e incorporé caché; según los pipelines, el despliegue habitual pasó a tomar menos de la mitad del tiempo. También evalué PM2 sobre Kubernetes y participé en retirarlo: la plataforma ya reiniciaba y controlaba los procesos, así que solo sumaba complejidad."
      },
      {
        label: "Con agentes de código",
        title: "Especificar antes de delegar",
        body: "Durante la migración trabajé con Spec-Driven Development, usando Codex y GitHub Copilot con modelos Claude. Antes de delegar una implementación o un refactor sobre el sistema en producción, definía la especificación, las restricciones, el contexto técnico y los criterios de aceptación."
      },
      {
        label: "Mirada de hoy",
        title: "Lo que revisaría",
        body: "Mantendría el principio de sacar los procesos pesados del API principal, pero revisaría la implementación de los jobs, reforzaría la reutilización de lógica y acordaría antes con frontend contratos de API explícitos para cada pantalla. Para seguir el estado de los procesos volvería a evaluar polling, SSE o WebSockets según el volumen y la complejidad, y agregaría una limpieza explícita de los archivos parciales de jobs fallidos."
      }
    ],
    limit: "Experiencia profesional anterior. No se publican datos, documentos ni código de la empresa."
  },
  {
    // Un caso por empresa (SPEC-005). Fuente: perfil maestro de postulaciones y LinkedIn de Francisco (SPEC-008).
    // Solo se nombra a West: el cliente y los productos se describen de forma genérica, a pedido de Francisco.
    slug: "west",
    name: "West Ingeniería",
    category: "laboral",
    label: "Experiencia previa · MRP adoptado",
    status: "completed",
    art: "west",
    question: "Replantear un MRP hasta que el cliente lo adoptara.",
    subtitle: "Referente técnico de una solución de planificación productiva para una cervecería importante del sur de Chile.",
    role: "Ingeniero de Software · referente técnico del producto",
    period: "De diciembre de 2022 a noviembre de 2025",
    stack: [
      "Oracle PL/SQL",
      "Oracle Database",
      "Python",
      "Pyomo",
      "OR-Tools",
      "JavaScript",
      "jQuery",
      "HTML",
      "CSS",
      "AWS",
      "Docker",
      "OSRM",
      "OpenStreetMap"
    ],
    decision: "Volver a levantar los requisitos con el cliente antes de seguir construyendo.",
    contributions: [
      "Rol técnico principal en la solución de planificación productiva: desarrollo full stack, lógica de negocio, inventario y reportes. Coordiné avances y repartí tareas del equipo.",
      "Contraparte técnica del cliente, incluida su gerencia de Supply Chain: levanté requisitos y llevé buena parte de las reuniones.",
      "Gestor de recetas y árboles de composición de productos, desde el mosto hasta el envasado.",
      "MRP para proyectar materias primas a distintos horizontes, alertar quiebres de stock y mostrar el inventario detenido.",
      "Lógica de negocio en Oracle PL/SQL, con procedimientos almacenados, transacciones y consultas sobre Oracle Database en AWS.",
      "Interfaces web con HTML, CSS, JavaScript y jQuery.",
      "Prototipo de optimización de rutas de última milla con Python y OR-Tools, con OSRM y OpenStreetMap en Docker."
    ],
    sections: [
      {
        label: "El problema",
        title: "Una solución que no respondía al cliente",
        body: "West desarrolla productos propios para empresas y los adapta a cada cliente. Participé en varios, con mi mayor responsabilidad en su solución de planificación productiva. Ahí detecté que la versión inicial no respondía a lo que necesitaba el cliente, una cervecería importante del sur de Chile. Volví a levantar requisitos con su equipo y replanteamos la solución."
      },
      {
        label: "MRP · adoptado",
        outcome: { work: "MRP", label: "Adoptado por el cliente", tone: "adopted" },
        title: "De la receta al cálculo de materiales",
        body: "Con datos exportados desde el ERP del cliente construimos árboles de receta desde el mosto hasta el envasado. Esa estructura alimenta el MRP. El cliente adoptó el MRP y sus configuraciones, y la información de planificación, que dependía de planillas, quedó centralizada en un sistema.",
        steps: [
          { title: "Recetas", body: "Un gestor carga componentes, subrecetas y relaciones entre etapas productivas." },
          { title: "Árbol de composición", body: "Cada producto final se descompone hasta sus materias primas, con trazabilidad de componentes." },
          { title: "MRP", body: "Proyecta las necesidades de materias primas a distintos horizontes de tiempo." },
          { title: "Inventario", body: "Alerta quiebres de stock y muestra el stock disponible y el detenido." }
        ]
      },
      {
        label: "Simulación · no entregada",
        outcome: { work: "Simulación", label: "No llegó a entregarse", tone: "stopped" },
        title: "Saber cuándo no comprometer una fecha",
        body: "La simulación productiva fue un frente distinto, modelado con Python y Pyomo, que incluía estimar las horas hombre y el personal requerido por turno. No llegó a una entrega final: comuniqué que los avances parciales no permitían comprometer una fecha responsable."
      },
      {
        label: "Rutas · prototipo",
        outcome: { work: "Rutas", label: "Prototipo en pausa, con resultados teóricos", tone: "pending" },
        title: "Optimización de última milla",
        body: "Desarrollé un prototipo de optimización de rutas con Python y OR-Tools. Modela puntos de recolección, capacidad de vehículos y eficiencia del recorrido, y usa OSRM y OpenStreetMap en Docker para calcular recorridos sobre el mapa. Llegó a resultados teóricos y luego se pausó."
      },
      {
        label: "Mirada de hoy",
        title: "Lo que haría distinto",
        body: "Concentramos mucha lógica de negocio en PL/SQL. Hoy evaluaría mover parte de ella a una capa de aplicación, para facilitar pruebas, versionado y evolución, considerando la cercanía a los datos, el volumen y la arquitectura existente: los procedimientos almacenados siguen siendo válidos en el contexto adecuado."
      }
    ],
    limit: "Experiencia profesional anterior. No se publican datos, pantallas ni código de West ni de sus clientes."
  }
]

export function caseHref(item: PortfolioCase): string {
  return item.category === 'laboral' ? `trayectoria/${item.slug}` : `proyectos/${item.slug}`
}

/** Caso anterior y siguiente dentro de la misma sección (Proyectos o Trayectoria). */
export function siblingCases(item: PortfolioCase): { previous?: PortfolioCase; next?: PortfolioCase } {
  const section = cases.filter((candidate) => (candidate.category === 'laboral') === (item.category === 'laboral'))
  const index = section.findIndex((candidate) => candidate.slug === item.slug)
  return { previous: section[index - 1], next: section[index + 1] }
}

export function findCase(slug: string): PortfolioCase {
  const item = cases.find((candidate) => candidate.slug === slug)
  if (!item) throw new Error(`Caso inexistente: ${slug}`)
  return item
}
