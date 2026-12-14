// Textos de Trayectoria, Perfil y Contacto traspasados desde figcraft/primera-version/index.html (SPEC-002).

// Línea de tiempo del presente al pasado (SPEC-006 R4). El período se lee del caso: solo existe si Francisco lo confirmó.
export const trajectory = {
  label: 'Experiencia profesional',
  title: ['Procesos reales.', 'Decisiones que importan.'],
  deck: 'Hoy desarrollo sistemas internos con agentes de IA; antes trabajé en backend, cloud y soluciones de planificación. Cada caso conserva su alcance y sus límites.',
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
      heading: 'Modernización documental',
      paragraphs: [
        'Migración de backend, procesamiento asíncrono y operación en Google Cloud.',
        'El relato se concentra en una transición gradual y en separar trabajo pesado del flujo principal.',
      ],
      linkLabel: 'Leer el caso de backend y cloud',
    },
    {
      company: 'West Ingeniería',
      role: 'Ingeniero de Software',
      current: false,
      case: 'west',
      heading: 'Planificación productiva y logística',
      paragraphs: [
        'El MRP adoptado por Kunstmann y la simulación no entregada se cuentan como trabajos distintos.',
        'LastMile también pertenece a esta experiencia laboral. Su interfaz y un optimizador de rutas no se consideran equivalentes.',
      ],
      linkLabel: 'Leer el caso de West',
    },
  ],
  education: {
    label: 'Formación',
    heading: 'Una base para seguir creciendo',
    items: [
      'Ingeniería Civil en Informática, Universidad Austral de Chile.',
      'Certificación Google Cloud Associate Cloud Engineer, según el contenido profesional revisado.',
    ],
  },
  scope: 'Los casos profesionales explican el trabajo sin mostrar documentos, datos ni código internos. No se extrapolan resultados de un proyecto a otro.',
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
      'Los vitrales son una forma de conectar las historias; las decisiones y la evidencia son lo que quiero que recuerdes.',
    ],
  },
} as const

export const contactPage = {
  label: 'Una conversación para empezar',
  title: ['¿Qué problema', 'podemos entender juntos?'],
  deck: 'Me interesa participar en soluciones de principio a fin y seguir creciendo en frontend y backend.',
  note: 'Una buena conversación puede comenzar con el contexto, incluso cuando la solución todavía no está clara.',
} as const
