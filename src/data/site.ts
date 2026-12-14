import type { SiteIdentity } from "../types/content";
import type { NavItem } from "../types/navigation";

export const siteIdentity: SiteIdentity = {
  author: "Andres Mauricio Peña Guasca",
  course: "FISH I – Técnicas de Aprendizaje Autónomo",
  program: "Ingeniería en Inteligencia Artificial y Ciencia de Datos",
  university: "Universidad del Cauca",
  project: "Sistema inteligente para analizar datos académicos de estudiantes",
  modality: "Trabajo individual",
};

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
