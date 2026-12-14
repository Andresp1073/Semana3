import type { AiContribution, AiTool } from "../types/content";

export const aiTools: AiTool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    role:
      "Lo utilicé como apoyo y revisé sus sugerencias con la rúbrica, corrigiendo alucinaciones que no correspondían a la actividad.",
    model: "Modelo predeterminado/estándar.",
  },
  {
    id: "copilot",
    name: "Copilot en VS Code",
    role:
      "Lo utilicé para actualizar técnicamente el sitio y su documentación, manteniendo el enfoque individual.",
    model: "Modelo predeterminado/estándar.",
  },
];

export const aiContributions: AiContribution[] = [
  {
    id: "revision",
    tool: "ChatGPT",
    contribution: "Lo utilicé como apoyo durante esta actividad.",
    humanReview:
      "Revisé sus sugerencias con la rúbrica y corregí alucinaciones que no correspondían a la actividad.",
  },
  {
    id: "sitio",
    tool: "Copilot en VS Code",
    contribution:
      "Lo utilicé para actualizar los textos y el código del sitio, documentando el trabajo individual realizado.",
    humanReview:
      "Contrasté los cambios con la rúbrica, verifiqué los enlaces y revisé el contenido.",
  },
];

export const aiDeclaration =
  "Utilicé ChatGPT con su modelo predeterminado/estándar como apoyo durante esta actividad. También utilicé Copilot en VS Code, con el modelo predeterminado/estándar, para actualizar el sitio y su documentación. Revisé las sugerencias de ChatGPT con la rúbrica y corregí alucinaciones que no correspondían a la actividad.";
