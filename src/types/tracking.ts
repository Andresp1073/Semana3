export const TRACKING_DAY_IDS = [
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
] as const;

export type TrackingDayId = (typeof TRACKING_DAY_IDS)[number];

export const DIFFICULTY_STATUSES = [
  "pendiente",
  "en-proceso",
  "resuelta",
] as const;

export type DifficultyStatus = (typeof DIFFICULTY_STATUSES)[number];

export interface StudySession {
  id: string;
  date: string;
  note: string;
  createdAt: string;
}

export interface DifficultyEntry {
  id: string;
  difficulty: string;
  related: string;
  improvement: string;
  status: DifficultyStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentAnswer {
  answer: string;
  updatedAt: string | null;
}

export interface PlannerWeek {
  completedDays: TrackingDayId[];
  updatedAt: string | null;
}

export interface PlannerState {
  weeks: Record<string, PlannerWeek>;
  updatedAt: string | null;
}

export interface ProtocolStateV2 {
  schemaVersion: 2;
  planner: PlannerState;
  sessions: StudySession[];
  difficulties: DifficultyEntry[];
  selfAssessment: Record<string, AssessmentAnswer>;
  updatedAt: string | null;
}

export interface ProtocolStateV1 {
  schemaVersion: 1;
  planner: {
    completedDays: TrackingDayId[];
    updatedAt: string | null;
  };
  sessions: StudySession[];
  difficulties: DifficultyEntry[];
  selfAssessment: Record<string, AssessmentAnswer>;
  updatedAt: string | null;
}

export interface StudySessionInput {
  date: string;
  note: string;
}

export interface DifficultyInput {
  difficulty: string;
  related: string;
  improvement: string;
  status: DifficultyStatus;
}
