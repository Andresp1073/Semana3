import type { Commitment, WeekBlock } from "../types/content";

export const weeklyPlan: WeekBlock[] = [
  {
    id: "lunes",
    day: "Lunes",
    duration: "45 min",
    activity: "Planificar la semana y estudiar un tema prioritario",
    technique: "Planificación breve + Pomodoro 25/5",
    expected: "Tres prioridades y una tarea académica iniciada",
  },
  {
    id: "martes",
    day: "Martes",
    duration: "50 min",
    activity: "Investigar y estudiar un tema del proyecto",
    technique: "Dos ciclos Pomodoro",
    expected: "Notas propias y dudas identificadas",
  },
  {
    id: "miercoles",
    day: "Miércoles",
    duration: "50 min",
    activity: "Resolver ejercicios de programación y bases de datos",
    technique: "Práctica guiada",
    expected: "Ejercicios resueltos y errores explicados",
  },
  {
    id: "jueves",
    day: "Jueves",
    duration: "50 min",
    activity: "Avanzar un componente del proyecto integrador",
    technique: "Dos ciclos Pomodoro",
    expected: "Un entregable parcial revisable",
  },
  {
    id: "viernes",
    day: "Viernes",
    duration: "45 min",
    activity: "Cerrar una tarea y revisar el avance para ajustar la próxima semana",
    technique: "Cierre activo + revisión semanal",
    expected: "Un producto registrado, ajustes y siguiente paso",
  },
];

export const pomodoroSteps: Commitment[] = [
  {
    id: "preparar",
    title: "Preparar",
    detail:
      "Elegir una sola tarea concreta, reunir los recursos y cerrar las pestañas que no se necesitan.",
  },
  {
    id: "concentrar",
    title: "Concentrarse",
    detail:
      "Trabajar 25 minutos sin interrupciones. Si aparece una idea ajena, anotarla y volver a la tarea.",
  },
  {
    id: "descansar",
    title: "Descansar",
    detail:
      "Hacer una pausa de 5 minutos: levantarse, mirar lejos, hidratarse o respirar, sin revisar redes.",
  },
  {
    id: "cerrar",
    title: "Cerrar el ciclo",
    detail:
      "Después de cuatro ciclos, tomar un descanso más largo y registrar qué avanzó y qué sigue.",
  },
];

export const timePrinciples: Commitment[] = [
  {
    id: "prioridad",
    title: "Una prioridad por bloque",
    detail:
      "El bloque se define por la tarea que se va a terminar, no por la cantidad de cosas que se van a empezar.",
  },
  {
    id: "energia",
    title: "La tarea exigente primero",
    detail:
      "Las actividades que requieren más concentración se ubican en el horario de mayor energía disponible.",
  },
  {
    id: "cierre",
    title: "Cerrar con el siguiente paso",
    detail:
      "Cada sesión termina anotando el próximo paso concreto. Así la siguiente sesión puede comenzar sin dudas.",
  },
];
