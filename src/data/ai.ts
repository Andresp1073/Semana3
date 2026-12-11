import type { AiContribution, AiTool, Commitment } from "../types/content";

export const aiTools: AiTool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    role: "Apoyo para estructurar ideas, revisar redacción, proponer preguntas de estudio y comparar alternativas de organización.",
    model:
      "Modelo no especificado en este documento: debe confirmarse en la cuenta utilizada.",
  },
  {
    id: "opencode",
    name: "OpenCode",
    role: "Asistencia de desarrollo para implementar la interfaz, revisar estilos, detectar errores de tipos y ejecutar verificaciones técnicas.",
    model:
      "opencode/big-pickle, registrado en la configuración de esta sesión de desarrollo.",
  },
];

export const aiContributions: AiContribution[] = [
  {
    id: "estructura",
    tool: "ChatGPT",
    contribution:
      "Propuesta de organización de las siete secciones y de la secuencia entre planificación, ejecución, evaluación y mejora.",
    humanReview:
      "Se contrastó con las instrucciones de la fase y con la guía de la semana anterior; se conservaron solo las ideas coherentes con el enfoque del curso.",
  },
  {
    id: "redaccion",
    tool: "ChatGPT",
    contribution:
      "Revisión de claridad, ortografía y tono académico, además de preguntas para comprobar la comprensión del contenido.",
    humanReview:
      "Cada sugerencia se reescribió en lenguaje propio y se verificó que no introdujera datos, citas o afirmaciones sin respaldo.",
  },
  {
    id: "interfaz",
    tool: "OpenCode",
    contribution:
      "Implementación de componentes React, estilos responsive y estructura de datos para separar contenido y presentación.",
    humanReview:
      "Se revisaron los archivos generados, se ajustaron nombres, estilos y tipos, y se comprobó el resultado en el navegador.",
  },
  {
    id: "calidad",
    tool: "OpenCode",
    contribution:
      "Detección de errores de TypeScript, lint y build, además de revisión de enlaces externos y del comportamiento en distintos anchos.",
    humanReview:
      "Las verificaciones se ejecutaron de nuevo en el entorno local. No se aceptó un resultado hasta ver el comando o la comprobación correspondiente.",
  },
];

export const aiValidationSteps: Commitment[] = [
  {
    id: "contraste",
    title: "Contrastar con la instrucción",
    detail:
      "Comprobar que la propuesta responda a la tarea real y no solo a una interpretación general.",
  },
  {
    id: "fuentes",
    title: "Verificar datos y fuentes",
    detail:
      "Revisar nombres, cifras, citas y enlaces antes de incorporarlos. Si no se puede verificar, se elimina o se declara como pendiente.",
  },
  {
    id: "reescritura",
    title: "Reescribir con voz propia",
    detail:
      "Usar la IA para pensar y revisar, no para sustituir la explicación personal del contenido.",
  },
  {
    id: "prueba",
    title: "Probar el resultado",
    detail:
      "Ejecutar typecheck, lint, build, navegación y revisión responsive cuando la contribución afecta el producto.",
  },
  {
    id: "descarte",
    title: "Descartar lo que no aporta",
    detail:
      "Eliminar sugerencias genéricas, repetitivas o que no puedan justificarse con el contexto académico.",
  },
];

export const aiPrinciples: Commitment[] = [
  {
    id: "transparencia",
    title: "Transparencia",
    detail:
      "Declarar qué herramientas se usaron, para qué y con qué límites.",
  },
  {
    id: "verificacion",
    title: "Verificación",
    detail:
      "Ningún dato, cita o resultado se considera válido solo porque la IA lo propuso.",
  },
  {
    id: "autoridad",
    title: "Autoría académica",
    detail:
      "La selección, la argumentación y la responsabilidad final corresponden al estudiante.",
  },
  {
    id: "privacidad",
    title: "Privacidad",
    detail:
      "No compartir información personal, credenciales ni datos sensibles con herramientas externas.",
  },
];

export const aiDeclaration =
  "Declaro que ChatGPT y OpenCode se utilizaron como herramientas de apoyo para organizar ideas, revisar redacción, estructurar contenido, implementar la interfaz y ejecutar verificaciones técnicas. Sus propuestas fueron contrastadas con las instrucciones de la asignatura, la guía de la semana anterior y el estado real del proyecto. No se aceptaron citas, datos o resultados sin verificación. La selección del contenido, las decisiones académicas y la responsabilidad final son del estudiante.";
