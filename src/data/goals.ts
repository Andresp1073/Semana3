import type {
  Adjustment,
  Commitment,
  GoalActivity,
  SmartCriterion,
} from "../types/content";

export const smartGoal =
  "Durante las próximas dos semanas, fortalecer mi organización y aprendizaje autónomo mediante la realización de al menos cinco sesiones de estudio semanales, el desarrollo de las actividades programadas del proyecto integrador y una evaluación semanal de mis avances, con el propósito de cumplir las fechas establecidas e identificar oportunidades de mejora.";

export const smartCriteria: SmartCriterion[] = [
  {
    letter: "S",
    name: "Específico",
    question: "¿Qué quiero lograr exactamente?",
    application:
      "Organizarme mejor y aprender de forma autónoma mediante sesiones concretas, actividades del proyecto y una revisión semanal.",
  },
  {
    letter: "M",
    name: "Medible",
    question: "¿Cómo sabré que lo logré?",
    application:
      "Cinco sesiones semanales, avances verificables en el proyecto y una evaluación registrada cada semana.",
  },
  {
    letter: "A",
    name: "Alcanzable",
    question: "¿Es posible con el tiempo y los recursos disponibles?",
    application:
      "Cinco bloques de 45 a 50 minutos distribuidos de lunes a viernes, sin depender de herramientas pagas.",
  },
  {
    letter: "R",
    name: "Relevante",
    question: "¿Por qué vale la pena este esfuerzo?",
    application:
      "La organización sostenida favorece el aprendizaje autónomo, reduce la acumulación de tareas y fortalece el proyecto integrador.",
  },
  {
    letter: "T",
    name: "Temporal",
    question: "¿Cuándo se revisará y cuándo termina?",
    application:
      "Se aplica durante las próximas dos semanas, con una revisión cada viernes y un cierre al finalizar el periodo.",
  },
];

export const goalActivities: GoalActivity[] = [
  {
    id: "planificar",
    activity: "Planificar la semana",
    frequency: "Lunes, 45 min",
    indicator: "Tres prioridades y cinco bloques distribuidos",
    evidence: "Plan semanal escrito",
  },
  {
    id: "sesiones",
    activity: "Completar cinco sesiones de estudio",
    frequency: "Martes a viernes, según el plan",
    indicator: "Cinco bloques cerrados con una nota breve de cierre",
    evidence: "Notas fechadas o lista de cierre",
  },
  {
    id: "proyecto",
    activity: "Avanzar el proyecto integrador",
    frequency: "Jueves, 50 min",
    indicator: "Un avance verificable en el componente elegido",
    evidence: "Archivo, ejercicio, borrador o commit",
  },
  {
    id: "dificultades",
    activity: "Identificar dificultades",
    frequency: "Viernes, 45 min",
    indicator: "Al menos una dificultad con su causa probable",
    evidence: "Registro de revisión semanal",
  },
  {
    id: "ajuste",
    activity: "Ajustar la siguiente semana",
    frequency: "Viernes, 45 min",
    indicator: "Un cambio justificado en el plan",
    evidence: "Plan actualizado",
  },
];

export const goalReviewSteps: Commitment[] = [
  {
    id: "antes",
    title: "Antes de la semana",
    detail:
      "Revisar la meta, elegir las tres prioridades y reservar los cinco bloques en el calendario.",
  },
  {
    id: "sesion",
    title: "Al cerrar cada sesión",
    detail:
      "Anotar qué se completó, qué quedó pendiente y cuál es el siguiente paso. No se trata de llenar un formulario, sino de dejar una huella útil.",
  },
  {
    id: "viernes",
    title: "Cada viernes",
    detail:
      "Contrastar lo planificado con la evidencia disponible, explicar la diferencia y decidir un ajuste concreto.",
  },
  {
    id: "cierre",
    title: "Al finalizar las dos semanas",
    detail:
      "Valorar si la meta se cumplió, qué estrategia funcionó y qué conviene conservar en el siguiente periodo.",
  },
];

export const goalAdjustments: Adjustment[] = [
  {
    id: "tiempo",
    difficulty: "No se completan las cinco sesiones",
    action:
      "Revisar si el horario es realista, proteger tres bloques mínimos y redistribuir los otros dos.",
  },
  {
    id: "evidencia",
    difficulty: "El avance no deja evidencia clara",
    action:
      "Definir desde el inicio qué archivo, nota o ejercicio demostrará el resultado de la sesión.",
  },
  {
    id: "dispersion",
    difficulty: "La sesión se dispersa",
    action:
      "Reducir el alcance a una sola tarea y usar un ciclo Pomodoro antes de ampliar el trabajo.",
  },
  {
    id: "meta",
    difficulty: "La meta resulta demasiado amplia",
    action:
      "Mantener el propósito y dividirlo en entregables semanales más pequeños y verificables.",
  },
];
