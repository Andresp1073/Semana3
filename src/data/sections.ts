import type { SectionMeta } from "../types/content";
import type { SectionId } from "../types/navigation";

export type ContentSectionId = Exclude<SectionId, "inicio">;

export const protocolSections: Record<ContentSectionId, SectionMeta> = {
  tiempo: {
    id: "tiempo",
    number: 1,
    title: "Organización del tiempo",
    summary:
      "Una propuesta semanal de cinco bloques y ciclos Pomodoro para proteger la concentración y priorizar lo importante.",
  },
  metas: {
    id: "metas",
    number: 2,
    title: "Gestión y seguimiento de metas",
    summary:
      "Una meta SMART a dos semanas, con actividades, indicadores y evidencias observables para revisar el avance con criterio y ajustar lo necesario.",
  },
  colaboracion: {
    id: "colaboracion",
    number: 3,
    title: "Aprendizaje colaborativo como competencia",
    summary:
      "Registro del trabajo realizado individualmente: organización, desarrollo del recurso interactivo y revisión de contenido con la rúbrica.",
  },
  comunidad: {
    id: "comunidad",
    number: 4,
    title: "Comunidad de aprendizaje",
    summary:
      "Compartir, interactuar, retroalimentar y mejorar: un ciclo sencillo para convertir los aportes individuales en aprendizaje colectivo.",
  },
  herramientas: {
    id: "herramientas",
    number: 5,
    title: "Herramientas digitales",
    summary:
      "Google Sheets para organizar el plan semanal y Miro para representar visualmente las ideas del proyecto.",
  },
  ia: {
    id: "ia",
    number: 6,
    title: "Declaración de uso de inteligencia artificial",
    summary:
      "Declaración de las herramientas de IA utilizadas y de la revisión aplicada al contenido.",
  },
  evaluacion: {
    id: "evaluacion",
    number: 7,
    title: "Autoevaluación y mejora continua",
    summary:
      "Cinco preguntas de autoevaluación, registro de dificultades y un ciclo de mejora aplicado al plan individual.",
  },
};
