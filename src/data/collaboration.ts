import type { Commitment, GroupStep } from "../types/content";

export const collaborationStatement =
  "Aunque esta actividad se desarrolla individualmente, el aprendizaje colaborativo sigue siendo importante para fortalecer mis conocimientos y prepararme para futuros trabajos en equipo.";

export const personalCommitments: Commitment[] = [
  {
    id: "acuerdos",
    title: "Cumplir los acuerdos",
    detail:
      "Respetar las fechas, los formatos y las responsabilidades definidas antes de empezar.",
  },
  {
    id: "comunicacion",
    title: "Comunicar a tiempo",
    detail:
      "Avisar cuando surge una dificultad, en lugar de esperar a que el problema afecte al equipo.",
  },
  {
    id: "calidad",
    title: "Entregar con calidad",
    detail:
      "Revisar el propio aporte antes de compartirlo y asumir la responsabilidad de corregirlo.",
  },
  {
    id: "escucha",
    title: "Escuchar y preguntar",
    detail:
      "Dar espacio a otras perspectivas y pedir aclaraciones cuando una idea no sea comprensible.",
  },
  {
    id: "retroalimentacion",
    title: "Recibir crítica con apertura",
    detail:
      "Separar la crítica sobre el trabajo de la valoración personal y usarla para mejorar.",
  },
  {
    id: "apoyo",
    title: "Apoyar sin sustituir",
    detail:
      "Compartir recursos y explicar procesos, sin asumir el trabajo que corresponde a otra persona.",
  },
];

export const groupProtocol: GroupStep[] = [
  {
    id: "objetivo",
    number: "01",
    title: "Definir el objetivo común",
    detail:
      "Aclarar qué se quiere lograr, cuál es el alcance y cómo se reconocerá un trabajo terminado.",
    output: "Objetivo y entregable acordados",
  },
  {
    id: "roles",
    number: "02",
    title: "Asignar roles y responsabilidades",
    detail:
      "Distribuir tareas según el objetivo, no solo por disponibilidad. Cada aporte debe tener una persona responsable.",
    output: "Responsabilidades visibles",
  },
  {
    id: "fechas",
    number: "03",
    title: "Acordar fechas y canales",
    detail:
      "Definir hitos parciales, un canal principal de comunicación y la forma de compartir archivos.",
    output: "Calendario y canal definidos",
  },
  {
    id: "avances",
    number: "04",
    title: "Compartir avances y recursos",
    detail:
      "Publicar versiones parciales con suficiente anticipación para que el equipo pueda revisarlas.",
    output: "Aportes disponibles para revisión",
  },
  {
    id: "revision",
    number: "05",
    title: "Revisar y retroalimentar",
    detail:
      "Contrastar el trabajo con el objetivo, señalar fortalezas y proponer mejoras concretas antes de la entrega.",
    output: "Observaciones y correcciones",
  },
  {
    id: "cierre",
    number: "06",
    title: "Cerrar y evaluar",
    detail:
      "Entregar la versión final, reconocer los aprendizajes y valorar qué funcionó y qué debe cambiarse en el próximo equipo.",
    output: "Entrega final y balance breve",
  },
];
