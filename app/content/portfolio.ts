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
      text: "Trabajé en la migración de datos y en el procesamiento asíncrono en Google Cloud, separando las operaciones pesadas del flujo principal para sostener una transición gradual.",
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
      title: "Un MRP de planificación productiva, adoptado por Kunstmann.",
      text: "Trabajé en soluciones de planificación productiva y logística con un rol full stack, desde los datos hasta la interfaz.",
      stack: [
        "Python",
        "Oracle PL/SQL"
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
    slug: "modernizacion-documental",
    name: "Modernización documental",
    category: "laboral",
    label: "Experiencia previa · producción",
    status: "completed",
    art: "modernizacion",
    question: "Cambiar el backend sin perder de vista la operación.",
    subtitle: "Experiencia de backend y cloud en CyD Tecnología.",
    role: "Backend Developer",
    stack: [
      "TypeScript",
      "NestJS",
      "MongoDB",
      "Google Cloud"
    ],
    decision: "Separar trabajo pesado y procesamiento asíncrono para una transición gradual.",
    sections: [
      {
        title: "El contexto",
        body: "Trabajé en la modernización del backend de una plataforma documental. El alcance descrito incluye migración de datos y procesamiento asíncrono en Google Cloud."
      },
      {
        title: "Mi foco",
        body: "El caso se concentra en backend, datos y ejecución de operaciones fuera de la solicitud principal. La contribución individual y los límites del trabajo se explicarán con material permitido."
      },
      {
        title: "La decisión que quiero mostrar",
        body: "Separar operaciones pesadas del flujo principal y sostener una transición gradual. El interés técnico está en el criterio y en sus consecuencias operativas."
      },
      {
        title: "Evidencia y límites",
        body: "El contenido profesional existente describe trabajo llevado a producción. No se verifica la operación actual ni se exponen datos, código o documentos internos. No incluyo métricas de despliegue sin respaldo revisado."
      }
    ],
    limit: "Caso profesional en preparación editorial. Material interno no publicado; detalle y capturas sujetos a revisión."
  },
  {
    // Un caso por empresa (SPEC-005, 2026-12-13): une «Planificación en West» y «LastMile».
    // Cada trabajo conserva su resultado en su propia sección; ninguno se traslada a otro.
    slug: "west",
    name: "West Ingeniería",
    category: "laboral",
    label: "Experiencia previa · estado por trabajo",
    status: "mixed",
    art: "west",
    question: "Tres trabajos, cada uno con su propio resultado.",
    subtitle: "Planificación productiva y logística como Ingeniero de Software.",
    role: "Ingeniero de Software",
    stack: [
      "Python",
      "Oracle PL/SQL"
    ],
    decision: "Contar cada trabajo por separado, con su alcance real.",
    sections: [
      {
        label: "MRP · adoptado",
        outcome: { work: "MRP", label: "Adoptado por Kunstmann", tone: "adopted" },
        title: "Un MRP adoptado por Kunstmann",
        body: "El MRP fue adoptado por Kunstmann. Ese resultado corresponde a ese trabajo y no se traslada a otros desarrollos realizados durante la misma experiencia."
      },
      {
        label: "Simulación · no entregada",
        outcome: { work: "Simulación", label: "No se entregó", tone: "stopped" },
        title: "Una simulación que no se entregó",
        body: "La simulación fue un trabajo distinto que no se entregó. No se inventa una causa, una adopción ni un resultado final para completarle la historia."
      },
      {
        label: "LastMile · por revisar",
        outcome: { work: "LastMile", label: "Aporte y estado por revisar", tone: "pending" },
        title: "Una interfaz logística",
        body: "LastMile fue creado durante mi trabajo en West. La revisión identifica una interfaz logística y trabajo de agrupación de órdenes; eso no basta para afirmar que implementa por sí mismo un optimizador de rutas. El aporte individual, el estado funcional y el material que puede compartirse requieren revisión."
      },
      {
        label: "Cómo lo cuento",
        title: "Qué conservar al contarlo",
        body: "Esta experiencia aporta contexto de planificación productiva y logística, con trabajo full stack. Una explicación clara del problema, mi aporte y las decisiones tiene más valor que agrupar todos los desarrollos bajo una afirmación de éxito."
      }
    ],
    limit: "Experiencia profesional anterior. Los resultados y estados se distinguen por trabajo; no se publica material interno ni se afirma una optimización de rutas validada."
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
