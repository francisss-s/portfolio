// Textos de Trayectoria, Perfil y Contacto traspasados desde figcraft/primera-version/index.html (SPEC-002).

// Línea de tiempo del presente al pasado (SPEC-006 R4). El período se lee del caso: solo existe si Francisco lo confirmó.
export const trajectory = {
  label: 'Experiencia profesional',
  title: ['Procesos reales.', 'Decisiones que importan.'],
  deck: 'Hoy desarrollo sistemas internos con agentes de IA; antes trabajé en backend, cloud y soluciones de planificación. Cada caso cuenta el problema, lo que construí y su resultado.',
  stops: [
    {
      company: 'MARCOR',
      role: 'Desarrollo Informático',
      current: true,
      case: 'marcor',
      heading: 'Sistemas internos con agentes de IA',
      paragraphs: [
        'Backend, frontend y agentes de un sistema de bodega que reemplazó un proceso manual entre Oficina Técnica, Adquisiciones, Bodega Central y Bodega de Obra.',
        'También creé herramientas internas para organizar proyectos con kanban y Gantt.',
        'Hoy construyo un sistema de control para gestionar y medir los agentes del equipo.',
      ],
      linkLabel: 'Leer el caso de MARCOR',
    },
    {
      company: 'CyD Tecnología',
      role: 'Backend Developer',
      current: false,
      case: 'modernizacion-documental',
      heading: 'Único backend de una migración en producción',
      paragraphs: [
        'Diseñé y construí el nuevo backend de una plataforma documental, migrando desde Firebase y Google Drive hacia NestJS, MongoDB y Cloud Storage.',
        'Diagnostiqué con métricas de Google Cloud por qué fallaban las descargas grandes y las saqué del API principal con Cloud Tasks y Cloud Run Jobs.',
      ],
      linkLabel: 'Leer el caso de CyD',
    },
    {
      company: 'West Ingeniería',
      role: 'Ingeniero de Software',
      current: false,
      case: 'west',
      heading: 'Un MRP adoptado por una cervecería',
      paragraphs: [
        'Referente técnico de una solución de planificación productiva: replanteé la solución con el cliente y coordiné el desarrollo de un MRP que adoptó.',
        'Gestor de recetas, MRP e inventario sobre Oracle PL/SQL; simulación con Pyomo y un prototipo de rutas con OR-Tools.',
      ],
      linkLabel: 'Leer el caso de West',
    },
  ],
  education: {
    label: 'Formación',
    heading: 'Una base para seguir creciendo',
    items: [
      'Ingeniería Civil en Informática, Universidad Austral de Chile. Titulado con distinción en noviembre de 2024.',
      'Certificación Google Cloud Associate Cloud Engineer.',
      'Inglés B2, certificado EF SET (59/100).',
    ],
  },
  scope: 'Los casos explican el trabajo sin mostrar documentos, datos ni código de las empresas ni de sus clientes.',
} as const

export const profilePage = {
  label: 'Perfil / La forma de trabajar',
  title: ['Entender juntos.', 'Construir de principio a fin.'],
  deck: 'Me interesa crecer como desarrollador full stack, tanto en frontend como en backend, y hacerme cargo de funcionalidades completas.',
  principles: [
    { label: 'Escuchar', heading: 'El contexto antes que la solución', body: 'Disfruto hablar con quienes tienen el problema, entender cómo trabajan y proponer una solución con ellos.' },
    { label: 'Construir', heading: 'Conectar las partes', body: 'Me interesa recorrer el camino desde la interfaz y los datos hasta el backend y el despliegue, y seguir mejorando lo construido con quienes lo usan.' },
    { label: 'Crecer', heading: 'Más responsabilidad, con el tiempo', body: 'Quiero seguir desarrollando criterio técnico y, con el tiempo, asumir más responsabilidad y ayudar a otros a crecer.' },
  ],
  inspiration: {
    label: 'Inspiración',
    heading: 'Los mundos que me acompañan',
    paragraphs: [
      'Los videojuegos, la tecnología y el anime son parte de mis intereses, junto con la cultura hispana y la japonesa. De ahí vienen la luz, la exploración y el carácter pictórico de este portafolio.',
      'Lo que más me gusta de los vitrales es la luz. Sin ella son vidrio y plomo; cuando el sol los atraviesa, llenan el lugar de colores. Con el software me pasa algo parecido: cobra sentido cuando las personas lo usan en su trabajo.',
      'Por eso los vitrales conectan las historias de este portafolio, pero lo que quiero que recuerdes son las decisiones y la evidencia de cada caso.',
    ],
  },
} as const

export const contactPage = {
  label: 'Una conversación para empezar',
  title: ['¿Qué problema', 'podemos entender juntos?'],
  deck: 'Me interesa participar en soluciones de principio a fin y seguir creciendo en frontend y backend.',
  note: 'Una buena conversación puede comenzar con el contexto, incluso cuando la solución todavía no está clara.',
} as const
