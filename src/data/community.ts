import type { Commitment, CycleStep } from "../types/content";

export const communityCommitments: Commitment[] = [
  {
    id: "compartir",
    title: "Compartir lo que sé",
    detail:
      "Publicar apuntes, recursos y explicaciones propias cuando puedan ayudar a otra persona a comprender un tema.",
  },
  {
    id: "preguntar",
    title: "Preguntar con claridad",
    detail:
      "Formular preguntas específicas, mostrar qué se intentó y explicar dónde aparece la dificultad.",
  },
  {
    id: "responder",
    title: "Responder con respeto",
    detail:
      "Explicar sin ridiculizar, reconocer los límites del propio conocimiento y citar la fuente cuando corresponda.",
  },
  {
    id: "retroalimentar",
    title: "Dar retroalimentación útil",
    detail:
      "Comentar la idea o el trabajo, no a la persona. Señalar una fortaleza y una mejora posible.",
  },
  {
    id: "perspectivas",
    title: "Abrirse a otras perspectivas",
    detail:
      "Escuchar enfoques distintos y revisar las propias conclusiones antes de defenderlas.",
  },
  {
    id: "reciprocidad",
    title: "Cuidar la reciprocidad",
    detail:
      "No limitarse a pedir ayuda. Devolver tiempo, recursos y apoyo a la comunidad.",
  },
];

export const communityCycle: CycleStep[] = [
  {
    id: "compartir",
    number: "01",
    title: "Compartir",
    detail:
      "Poner a disposición un recurso, una duda o un avance con la información suficiente para que otra persona pueda comprenderlo.",
  },
  {
    id: "interactuar",
    number: "02",
    title: "Interactuar",
    detail:
      "Dialogar, preguntar y contrastar perspectivas. La interacción convierte un aporte aislado en una conversación de aprendizaje.",
  },
  {
    id: "retroalimentar",
    number: "03",
    title: "Retroalimentar",
    detail:
      "Ofrecer observaciones concretas, argumentadas y respetuosas que permitan revisar el trabajo o la idea.",
  },
  {
    id: "mejorar",
    number: "04",
    title: "Mejorar",
    detail:
      "Incorporar lo aprendido, corregir lo necesario y volver a compartir una versión más clara o completa.",
  },
];

export const communityPractices: string[] = [
  "Agradecer el aporte antes de proponer un cambio.",
  "Citar la fuente cuando se comparte material de otra persona.",
  "Evitar comparaciones que descalifiquen y centrarse en el trabajo observable.",
  "Cerrar cada intercambio con una acción concreta o una duda resuelta.",
];
