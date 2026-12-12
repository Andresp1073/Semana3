import type { SectionId } from "./navigation";

export interface SiteIdentity {
  author: string;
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

export interface SectionMeta {
  id: SectionId;
  number: number;
  title: string;
  summary: string;
}

export interface WeekBlock {
  id: string;
  day: string;
  duration: string;
  activity: string;
  technique: string;
  expected: string;
}

export interface SmartCriterion {
  letter: string;
  name: string;
  question: string;
  application: string;
}

export interface GoalActivity {
  id: string;
  activity: string;
  frequency: string;
  indicator: string;
  evidence: string;
}

export interface Adjustment {
  id: string;
  difficulty: string;
  action: string;
}

export interface Commitment {
  id: string;
  title: string;
  detail: string;
}

export interface GroupStep {
  id: string;
  number: string;
  title: string;
  detail: string;
  output: string;
}

export interface CycleStep {
  id: string;
  number: string;
  title: string;
  detail: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  purpose: string;
  value: string;
  url: string;
}

export interface AiTool {
  id: string;
  name: string;
  role: string;
  model: string;
}

export interface AiContribution {
  id: string;
  tool: string;
  contribution: string;
  humanReview: string;
}

export interface AssessmentQuestion {
  id: string;
  number: string;
  question: string;
  purpose: string;
}

export interface EvaluationCriterion {
  id: string;
  criterion: string;
  observable: string;
  indicator: string;
}
