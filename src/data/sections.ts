import type { ProtocolSection } from "../types/content";

export const protocolSections: ProtocolSection[] = [
  {
    id: "tiempo",
    number: 1,
    title: "Organización del tiempo",
    summary:
      "Planificación por bloques de tiempo y técnica Pomodoro para distribuir las actividades académicas de la semana y sostener la concentración.",
    focus:
      "La sección articulará un plan semanal de lunes a viernes con bloques de 45 a 50 minutos, ciclos Pomodoro de 25 minutos de concentración y 5 de descanso, prioridades y registro de avances.",
    plannedItems: [
      "Técnica seleccionada y justificación",
      "Aplicación paso a paso",
      "Plan semanal con actividades marcables",
      "Nota sobre horarios ajustables",
    ],
    progress: {
      value: 0,
      max: 5,
      label: "Actividades del plan completadas",
      hint: "El registro real se habilitará en una fase posterior.",
    },
  },
  {
    id: "metas",
    number: 2,
    title: "Gestión y seguimiento de metas",
    summary:
      "Una meta SMART orientada a fortalecer la organización y el aprendizaje autónomo durante las próximas dos semanas.",
    focus:
      "El panel permitirá registrar actividades, asignar fechas, cambiar su estado y visualizar el avance real, las tareas pendientes y las dificultades con sus acciones de mejora.",
    plannedItems: [
      "Meta SMART y actividades asociadas",
      "Indicadores de cumplimiento",
      "Registro de tareas y estados",
      "Dificultades y acciones de mejora",
    ],
    progress: {
      value: 0,
      max: 100,
      label: "Avance de actividades registradas",
      hint: "Aún no hay actividades. El progreso inicia vacío y dependerá de tus registros.",
    },
  },
  {
    id: "colaboracion",
    number: 3,
    title: "Aprendizaje colaborativo y trabajo académico",
    summary:
      "El protocolo es individual, pero reconoce el valor de colaborar cuando las actividades académicas requieren trabajo en equipo.",
    focus:
      "Se presentarán los compromisos personales y el protocolo para trabajos grupales: objetivo común, responsabilidades, fechas, comunicación y seguimiento de aportes.",
    plannedItems: [
      "Declaración de gestión individual",
      "Compromisos de colaboración",
      "Protocolo para trabajos grupales",
      "Acuerdos, fechas y seguimiento",
    ],
  },
  {
    id: "comunidad",
    number: 4,
    title: "Comunidad de aprendizaje",
    summary:
      "Aprender también significa compartir: participar, intercambiar recursos y recibir críticas constructivas para fortalecer la formación.",
    focus:
      "La sección integrará compromisos de participación y el ciclo Compartir → Interactuar → Retroalimentar → Mejorar como una tarjeta visual.",
    plannedItems: [
      "Compromisos de participación",
      "Intercambio de recursos y apoyo",
      "Ciclo de aprendizaje comunitario",
      "Apertura a diferentes perspectivas",
    ],
  },
  {
    id: "herramientas",
    number: 5,
    title: "Herramientas digitales",
    summary:
      "Google Sheets, Miro y Visual Studio Code como apoyo para planificar, organizar ideas y construir el producto web.",
    focus:
      "Se explicará la función de cada herramienta y su relación: Miro organiza ideas, Google Sheets controla actividades y Visual Studio Code permite construir el sitio. Los enlaces y evidencias serán reales.",
    plannedItems: [
      "Google Sheets para planificación",
      "Miro para organización visual",
      "Visual Studio Code para desarrollo",
      "Enlaces oficiales y evidencias opcionales",
    ],
  },
  {
    id: "ia",
    number: 6,
    title: "Uso crítico y responsable de la inteligencia artificial",
    summary:
      "ChatGPT como apoyo para organizar ideas, proponer estrategias y orientar la construcción del sitio, con validación y criterio propio.",
    focus:
      "La sección distinguirá los aportes de la IA de los contenidos revisados y adaptados por el estudiante, e incluirá una declaración editable sobre su uso.",
    plannedItems: [
      "Propósito y aportes de la herramienta",
      "Validación frente a las instrucciones",
      "Reflexión sobre el uso responsable",
      "Declaración de apoyo y revisión",
    ],
  },
  {
    id: "evaluacion",
    number: 7,
    title: "Evaluación, coevaluación y mejora continua",
    summary:
      "Autoevaluación, retroalimentación entre compañeros y un ciclo de mejora para ajustar la organización y el aprendizaje.",
    focus:
      "Se incorporarán cinco preguntas de autoevaluación, el ciclo Planificar → Ejecutar → Evaluar → Mejorar y los criterios de coevaluación para actividades colaborativas.",
    plannedItems: [
      "Preguntas de autoevaluación",
      "Ciclo de mejora continua",
      "Criterios de coevaluación",
      "Reflexión de cierre",
    ],
  },
];
