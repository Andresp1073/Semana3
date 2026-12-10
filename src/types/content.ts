export interface SiteIdentity {
  course: string;
  shortCourse: string;
  program: string;
  university: string;
  project: string;
  modality: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  purpose: string;
  primaryAction: string;
  secondaryAction: string;
}

export interface Highlight {
  title: string;
  detail: string;
}

export interface SectionProgress {
  value: number;
  max: number;
  label: string;
  hint: string;
}

export interface ProtocolSection {
  id: string;
  number: number;
  title: string;
  summary: string;
  focus: string;
  plannedItems: string[];
  progress?: SectionProgress;
}
