import type { Commitment } from "../types/content";

export const collaborationStatement =
  "Desarrollé esta actividad de manera individual. Organicé el plan, elaboré el recurso interactivo y revisé su contenido con la rúbrica, sin atribuir aportes ni coevaluaciones grupales.";

export const individualCommitments: Commitment[] = [
  {
    id: "coordinacion",
    title: "Organización del tiempo",
    detail:
      "Organicé el plan semanal y el seguimiento de metas para distribuir las actividades de la entrega.",
  },
  {
    id: "contenido",
    title: "Revisión del contenido",
    detail:
      "Revisé el contenido con la rúbrica y corregí alucinaciones que no correspondían a la actividad.",
  },
  {
    id: "diseno",
    title: "Desarrollo del recurso",
    detail:
      "Desarrollé el sitio interactivo con un mapa radial y navegación por las secciones del plan.",
  },
  {
    id: "revision",
    title: "Verificación del sitio",
    detail:
      "Contrasté los cambios con la rúbrica, verifiqué los enlaces y revisé el contenido.",
  },
];
