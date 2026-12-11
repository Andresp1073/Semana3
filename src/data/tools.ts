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
    url: "https://sheets.google.com/",
  },
  {
    id: "miro",
    name: "Miro",
    category: "Pizarra visual colaborativa",
    purpose:
      "Representar el flujo del proyecto, ordenar ideas, relacionar conceptos y construir mapas visuales antes de redactar.",
    value:
      "Ayuda a pensar de forma espacial, detectar conexiones y explicar una idea compleja sin perder la visión general.",
    url: "https://miro.com/",
  },
  {
    id: "vscode",
    name: "Visual Studio Code",
    category: "Editor de código",
    purpose:
      "Construir y revisar el sitio del protocolo, organizar los archivos del proyecto y detectar errores antes de publicar.",
    value:
      "Integra edición, terminal y extensiones de verificación, lo que reduce el cambio constante de herramientas durante el desarrollo.",
    url: "https://code.visualstudio.com/",
  },
];

export const toolSelectionCriteria: string[] = [
  "Que la función principal responda a una necesidad real del proyecto.",
  "Que exista una versión gratuita suficiente para el trabajo académico.",
  "Que permita exportar o respaldar la información en un formato abierto.",
  "Que su curva de aprendizaje sea razonable para el tiempo disponible.",
];

export const toolSafeguards: string[] = [
  "No compartir datos personales de estudiantes en espacios públicos.",
  "Revisar los permisos antes de invitar a otras personas a un tablero o documento.",
  "Citar las plantillas, imágenes o recursos externos que se utilicen.",
  "Mantener una copia local de los archivos importantes del proyecto.",
];
