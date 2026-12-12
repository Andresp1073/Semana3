import type { HeroContent, Highlight, SiteIdentity } from "../types/content";
import type { NavItem } from "../types/navigation";

export const siteIdentity: SiteIdentity = {
  author: "Andres Mauricio Peña Guasca",
  course: "FISH I – Técnicas de Aprendizaje Autónomo",
  shortCourse: "FISH I",
  program: "Ingeniería en Inteligencia Artificial y Ciencia de Datos",
  university: "Universidad del Cauca",
  project: "Sistema inteligente para analizar datos académicos de estudiantes",
  modality: "Desarrollo individual",
};

export const heroContent: HeroContent = {
  title: "Protocolo personal de gestión del tiempo y metas de aprendizaje",
  subtitle:
    "Organiza tu tiempo, fortalece tu aprendizaje y alcanza tus objetivos académicos",
  purpose:
    "Fortalecer el aprendizaje autónomo mediante una mejor organización del tiempo, la definición de metas alcanzables y el uso responsable de herramientas digitales, aplicado a la formación universitaria y al desarrollo del proyecto integrador.",
  primaryAction: "Explorar las secciones",
  secondaryAction: "Ver meta SMART",
};

export const heroHighlights: Highlight[] = [
  {
    title: "7 secciones",
    detail: "Un recorrido completo por el protocolo",
  },
  {
    title: "Meta a dos semanas",
    detail: "Criterios SMART y evidencias observables",
  },
  {
    title: "Revisión crítica",
    detail: "Herramientas, IA y mejora continua",
  },
];

export const navItems: NavItem[] = [
  { id: "inicio", label: "Inicio" },
  { id: "tiempo", label: "Tiempo" },
  { id: "metas", label: "Metas" },
  { id: "colaboracion", label: "Colaboración" },
  { id: "comunidad", label: "Comunidad" },
  { id: "herramientas", label: "Herramientas" },
  { id: "ia", label: "IA" },
  { id: "evaluacion", label: "Evaluación" },
];
