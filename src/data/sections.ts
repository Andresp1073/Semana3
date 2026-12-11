import type { SectionMeta } from "../types/content";
import type { SectionId } from "../types/navigation";

export type ContentSectionId = Exclude<SectionId, "inicio">;

export const protocolSections: Record<ContentSectionId, SectionMeta> = {
  tiempo: {
    id: "tiempo",
    number: 1,
    title: "Organización del tiempo",
    summary:
      "Una propuesta semanal de cinco bloques y ciclos Pomodoro para proteger la concentración, priorizar lo importante y ajustar el plan sin culpa.",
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
    title: "Aprendizaje colaborativo y trabajo académico",
    summary:
      "Compromisos personales y un protocolo de seis pasos para participar con responsabilidad cuando el trabajo académico requiera un equipo.",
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
      "Google Sheets, Miro y Visual Studio Code como apoyos complementarios para planificar, organizar ideas y construir el producto web del proyecto.",
  },
  ia: {
    id: "ia",
    number: 6,
    title: "Uso crítico y responsable de la inteligencia artificial",
    summary:
      "ChatGPT y OpenCode como apoyos para pensar, redactar y desarrollar, siempre con verificación humana, trazabilidad y responsabilidad académica.",
  },
  evaluacion: {
    id: "evaluacion",
    number: 7,
    title: "Evaluación, coevaluación y mejora continua",
    summary:
      "Cinco preguntas de autoevaluación, criterios de coevaluación y un ciclo de mejora que conecta la organización del tiempo con la guía anterior.",
  },
};
