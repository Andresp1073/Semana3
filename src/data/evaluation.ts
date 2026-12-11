import type {
  AssessmentQuestion,
  Commitment,
  CycleStep,
  EvaluationCriterion,
} from "../types/content";

export const selfAssessmentQuestions: AssessmentQuestion[] = [
  {
    id: "cumplimiento",
    number: "01",
    question: "¿Cumplí las cinco sesiones y la meta SMART tal como las definí?",
    purpose:
      "Contrastar lo planificado con lo realizado, sin ajustar la meta para que parezca cumplida.",
  },
  {
    id: "evidencia",
    number: "02",
    question: "¿Qué evidencia concreta demuestra el avance?",
    purpose:
      "Distinguir una intención de un resultado observable: archivos, notas, ejercicios, borradores o commits.",
  },
  {
    id: "dificultad",
    number: "03",
    question: "¿Qué dificultad apareció y qué causa identifiqué?",
    purpose:
      "Describir el obstáculo y su causa probable antes de proponer una solución.",
  },
  {
    id: "estrategia",
    number: "04",
    question: "¿Qué estrategia funcionó y cuál debo cambiar?",
    purpose:
      "Conservar lo útil y modificar lo que no favorece el aprendizaje o el cumplimiento.",
  },
  {
    id: "ajuste",
    number: "05",
    question: "¿Qué ajuste concreto aplicaré en la siguiente semana?",
    purpose:
      "Cerrar la evaluación con una acción verificable, no con una intención general.",
  },
];

export const improvementCycle: CycleStep[] = [
  {
    id: "planificar",
    number: "01",
    title: "Planificar",
    detail:
      "Definir la meta, las prioridades, los bloques de tiempo y la evidencia que demostrará el avance.",
  },
  {
    id: "ejecutar",
    number: "02",
    title: "Ejecutar",
    detail:
      "Realizar las sesiones, registrar lo que ocurre y conservar los productos parciales.",
  },
  {
    id: "evaluar",
    number: "03",
    title: "Evaluar",
    detail:
      "Comparar el resultado con el indicador, identificar dificultades y reconocer aprendizajes.",
  },
  {
    id: "mejorar",
    number: "04",
    title: "Mejorar",
    detail:
      "Ajustar el plan, mantener las estrategias efectivas y volver a comenzar el ciclo con información nueva.",
  },
];

export const coEvaluationCriteria: EvaluationCriterion[] = [
  {
    id: "responsabilidad",
    criterion: "Responsabilidad",
    observable:
      "Asume sus tareas, reconoce errores y cumple los compromisos acordados.",
    indicator:
      "Aportes entregados en la fecha y correcciones atendidas.",
  },
  {
    id: "participacion",
    criterion: "Participación",
    observable:
      "Contribuye en las discusiones, propone ideas y facilita el avance del equipo.",
    indicator:
      "Intervenciones con contenido y apoyo concreto a una tarea compartida.",
  },
  {
    id: "comunicacion",
    criterion: "Comunicación",
    observable:
      "Expresa ideas con claridad, escucha y avisa a tiempo cuando surge un problema.",
    indicator:
      "Mensajes comprensibles, preguntas pertinentes y acuerdos confirmados.",
  },
  {
    id: "cumplimiento",
    criterion: "Cumplimiento",
    observable:
      "Respeta plazos, formatos y decisiones del equipo.",
    indicator:
      "Hitos entregados según el calendario y criterios de aceptación.",
  },
  {
    id: "calidad",
    criterion: "Calidad",
    observable:
      "Revisa su trabajo, argumenta sus decisiones y busca mejorar el resultado.",
    indicator:
      "Producto claro, coherente y ajustado al objetivo común.",
  },
  {
    id: "disposicion",
    criterion: "Disposición",
    observable:
      "Escucha críticas, colabora y mantiene una actitud respetuosa frente al trabajo conjunto.",
    indicator:
      "Respuesta abierta a la retroalimentación y disposición a revisar el propio aporte.",
  },
];

export const previousGuideLinks: Commitment[] = [
  {
    id: "cognicion",
    title: "Cognición",
    detail:
      "La guía anterior recordó que aprender exige investigar, practicar y compartir. Este protocolo convierte esas acciones en sesiones concretas y evidencia verificable.",
  },
  {
    id: "metacognicion",
    title: "Metacognición",
    detail:
      "Las preguntas de evaluación y el ciclo de mejora permiten reconocer qué se comprende, qué falta y cómo ajustar la estrategia.",
  },
  {
    id: "motivacion",
    title: "Motivación",
    detail:
      "La meta a dos semanas y los avances parciales ayudan a sostener el compromiso sin depender solo de la urgencia de una entrega.",
  },
  {
    id: "proyecto",
    title: "Proyecto integrador",
    detail:
      "El plan semanal reserva un bloque para avanzar el proyecto y revisar sus evidencias, de modo que la autorregulación se aplique a un resultado real.",
  },
];

export const closingIdeas: string[] = [
  "La evaluación no es una calificación aislada: es una pausa para observar el proceso y decidir el siguiente paso.",
  "Una meta se vuelve útil cuando puede contrastarse con una evidencia y ajustarse sin perder el propósito.",
  "Aprender a organizarse también implica reconocer límites, pedir ayuda y cambiar de estrategia cuando sea necesario.",
];
