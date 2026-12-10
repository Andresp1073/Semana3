export const SECTION_IDS = [
  "inicio",
  "tiempo",
  "metas",
  "colaboracion",
  "comunidad",
  "herramientas",
  "ia",
  "evaluacion",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export interface NavItem {
  id: SectionId;
  label: string;
}
