import type { ToolItem } from "../types/content";

export const toolItems: ToolItem[] = [
  {
    id: "sheets",
    name: "Google Sheets",
    category: "Hoja de cálculo colaborativa",
    purpose:
      "Organizar el plan semanal, las actividades, los indicadores y las fechas de revisión en una sola vista.",
    value:
      "Facilita ver la relación entre tiempo, tareas y evidencias, y permite compartir el seguimiento con otras personas cuando sea necesario.",
    url: "https://docs.google.com/spreadsheets/d/17VWsJMzqzEmg6or0SoC_5d0QeseGxpLlOWlmJD5a5qk/edit?gid=0#gid=0",
  },
  {
    id: "miro",
    name: "Miro",
    category: "Pizarra visual colaborativa",
    purpose:
      "Representar el flujo del proyecto, ordenar ideas, relacionar conceptos y construir mapas visuales antes de redactar.",
    value:
      "Ayuda a pensar de forma espacial, detectar conexiones y explicar una idea compleja sin perder la visión general.",
    url: "https://miro.com/app/board/uXjVEDLfr_o=/",
  },
];

export const toolSafeguards: string[] = [
  "No compartir datos personales de estudiantes en espacios públicos.",
  "Revisar los permisos antes de invitar a otras personas a un tablero o documento.",
  "Citar las plantillas, imágenes o recursos externos que se utilicen.",
  "Mantener una copia local de los archivos importantes del proyecto.",
];
