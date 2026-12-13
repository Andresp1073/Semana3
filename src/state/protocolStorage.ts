import { selfAssessmentQuestions } from "../data/evaluation";
import {
  DIFFICULTY_STATUSES,
  TRACKING_DAY_IDS,
  type AssessmentAnswer,
  type DifficultyEntry,
  type DifficultyStatus,
  type PlannerWeek,
  type ProtocolStateV2,
  type StudySession,
  type TrackingDayId,
} from "../types/tracking";
import {
  getWeekKey,
  isFutureDate,
  isValidDateInput,
  isValidDateTime,
  isValidWeekKey,
} from "../utils/date";

export const STORAGE_KEY = "protocolo.gestion.v2";
export const LEGACY_STORAGE_KEY = "protocolo.gestion.v1";
export const CORRUPT_STORAGE_KEY = "protocolo.gestion.v2.corrupt";
export const LEGACY_CORRUPT_STORAGE_KEY = "protocolo.gestion.v1.corrupt";

const LIMITS = {
  answer: 4000,
  difficulty: 700,
  related: 700,
  improvement: 1200,
  note: 800,
  id: 160,
} as const;

export type StorageNoticeLevel = "warning" | "error";

export interface StorageOperationResult {
  ok: boolean;
  message?: string;
}

export interface LoadProtocolResult {
  state: ProtocolStateV2;
  notice: string | null;
  level: StorageNoticeLevel | null;
}

interface NormalizedState {
  state: ProtocolStateV2;
  repaired: boolean;
}

function createInitialState(): ProtocolStateV2 {
  return {
    schemaVersion: 2,
    planner: {
      weeks: {},
      updatedAt: null,
    },
    sessions: [],
    difficulties: [],
    selfAssessment: {},
    updatedAt: null,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTrackingDay(value: unknown): value is TrackingDayId {
  return (
    typeof value === "string" &&
    (TRACKING_DAY_IDS as readonly string[]).includes(value)
  );
}

function isDifficultyStatus(value: unknown): value is DifficultyStatus {
  return (
    typeof value === "string" &&
    (DIFFICULTY_STATUSES as readonly string[]).includes(value)
  );
}

function readText(
  value: unknown,
  maxLength: number,
): { value: string; repaired: boolean } | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return {
    value: trimmed.slice(0, maxLength),
    repaired: trimmed.length > maxLength,
  };
}

function readDateTime(value: unknown): string | null {
  if (typeof value === "string" && isValidDateTime(value)) {
    return value;
  }

  return null;
}

function readCompletedDays(value: unknown): {
  completedDays: TrackingDayId[];
  repaired: boolean;
} {
  if (!Array.isArray(value)) {
    return { completedDays: [], repaired: true };
  }

  const completedDays = TRACKING_DAY_IDS.filter((day) =>
    value.some((candidate) => candidate === day),
  );
  const repaired =
    value.some((candidate) => !isTrackingDay(candidate)) ||
    completedDays.length !== new Set(value).size;

  return { completedDays, repaired };
}

function normalizePlannerWeek(value: unknown): {
  week: PlannerWeek | null;
  repaired: boolean;
} {
  if (!isRecord(value)) {
    return { week: null, repaired: true };
  }

  const completed = readCompletedDays(value.completedDays);
  const updatedAt = readDateTime(value.updatedAt);
  const repaired =
    completed.repaired || (value.updatedAt !== null && !updatedAt);

  return {
    week: {
      completedDays: completed.completedDays,
      updatedAt,
    },
    repaired,
  };
}

function normalizePlanner(value: unknown): {
  weeks: Record<string, PlannerWeek>;
  updatedAt: string | null;
  repaired: boolean;
} {
  if (!isRecord(value)) {
    return { weeks: {}, updatedAt: null, repaired: true };
  }

  const updatedAt = readDateTime(value.updatedAt);
  let repaired = value.updatedAt !== null && !updatedAt;

  if (!isRecord(value.weeks)) {
    return { weeks: {}, updatedAt, repaired: true };
  }

  const weeks: Record<string, PlannerWeek> = {};

  for (const [weekKey, weekValue] of Object.entries(value.weeks)) {
    if (!isValidWeekKey(weekKey)) {
      repaired = true;
      continue;
    }

    const normalized = normalizePlannerWeek(weekValue);
    repaired = repaired || normalized.repaired;

    if (normalized.week) {
      weeks[weekKey] = normalized.week;
    }
  }

  return { weeks, updatedAt, repaired };
}

function normalizeSessions(value: unknown): {
  sessions: StudySession[];
  repaired: boolean;
} {
  if (!Array.isArray(value)) {
    return { sessions: [], repaired: true };
  }

  const sessions: StudySession[] = [];
  const seenIds = new Set<string>();
  let repaired = false;

  for (const item of value) {
    if (!isRecord(item)) {
      repaired = true;
      continue;
    }

    const id = readText(item.id, LIMITS.id);
    const note = readText(item.note, LIMITS.note);
    const createdAt = readDateTime(item.createdAt);
    const date = typeof item.date === "string" ? item.date : "";

    if (
      !id ||
      !id.value ||
      !note ||
      !note.value ||
      !createdAt ||
      !isValidDateInput(date) ||
      isFutureDate(date)
    ) {
      repaired = true;
      continue;
    }

    if (seenIds.has(id.value)) {
      repaired = true;
      continue;
    }

    seenIds.add(id.value);
    repaired = repaired || id.repaired || note.repaired;

    sessions.push({
      id: id.value,
      date,
      note: note.value,
      createdAt,
    });
  }

  return { sessions, repaired };
}

function normalizeDifficulties(value: unknown): {
  difficulties: DifficultyEntry[];
  repaired: boolean;
} {
  if (!Array.isArray(value)) {
    return { difficulties: [], repaired: true };
  }

  const difficulties: DifficultyEntry[] = [];
  const seenIds = new Set<string>();
  let repaired = false;

  for (const item of value) {
    if (!isRecord(item)) {
      repaired = true;
      continue;
    }

    const id = readText(item.id, LIMITS.id);
    const difficulty = readText(item.difficulty, LIMITS.difficulty);
    const related = readText(item.related, LIMITS.related);
    const improvement = readText(item.improvement, LIMITS.improvement);
    const createdAt = readDateTime(item.createdAt);
    const storedUpdatedAt = readDateTime(item.updatedAt);
    const updatedAt = storedUpdatedAt ?? createdAt;

    if (
      !id ||
      !id.value ||
      !difficulty ||
      !difficulty.value ||
      !related ||
      !related.value ||
      !improvement ||
      !improvement.value ||
      !createdAt ||
      !updatedAt
    ) {
      repaired = true;
      continue;
    }

    if (seenIds.has(id.value)) {
      repaired = true;
      continue;
    }

    seenIds.add(id.value);
    repaired =
      repaired ||
      id.repaired ||
      difficulty.repaired ||
      related.repaired ||
      improvement.repaired ||
      !storedUpdatedAt ||
      !isDifficultyStatus(item.status);

    difficulties.push({
      id: id.value,
      difficulty: difficulty.value,
      related: related.value,
      improvement: improvement.value,
      status: isDifficultyStatus(item.status) ? item.status : "pendiente",
      createdAt,
      updatedAt,
    });
  }

  return { difficulties, repaired };
}

function normalizeAssessment(value: unknown): {
  selfAssessment: Record<string, AssessmentAnswer>;
  repaired: boolean;
} {
  if (!isRecord(value)) {
    return { selfAssessment: {}, repaired: true };
  }

  const selfAssessment: Record<string, AssessmentAnswer> = {};
  let repaired = false;

  for (const question of selfAssessmentQuestions) {
    const candidate = value[question.id];

    if (candidate === undefined) {
      continue;
    }

    if (!isRecord(candidate)) {
      repaired = true;
      continue;
    }

    const answer = readText(candidate.answer, LIMITS.answer);
    const updatedAt = readDateTime(candidate.updatedAt);

    if (!answer) {
      repaired = true;
      continue;
    }

    repaired =
      repaired ||
      answer.repaired ||
      (candidate.updatedAt !== null && !updatedAt);

    selfAssessment[question.id] = {
      answer: answer.value,
      updatedAt,
    };
  }

  return { selfAssessment, repaired };
}

function normalizeProtocolState(value: unknown): NormalizedState | null {
  if (!isRecord(value) || value.schemaVersion !== 2) {
    return null;
  }

  const planner = normalizePlanner(value.planner);
  const sessions = normalizeSessions(value.sessions);
  const difficulties = normalizeDifficulties(value.difficulties);
  const assessment = normalizeAssessment(value.selfAssessment);
  const updatedAt = readDateTime(value.updatedAt);

  return {
    state: {
      schemaVersion: 2,
      planner: {
        weeks: planner.weeks,
        updatedAt: planner.updatedAt,
      },
      sessions: sessions.sessions,
      difficulties: difficulties.difficulties,
      selfAssessment: assessment.selfAssessment,
      updatedAt,
    },
    repaired:
      planner.repaired ||
      sessions.repaired ||
      difficulties.repaired ||
      assessment.repaired ||
      (value.updatedAt !== null && !updatedAt),
  };
}

function migrateLegacyState(value: unknown): NormalizedState | null {
  if (!isRecord(value) || value.schemaVersion !== 1) {
    return null;
  }

  const plannerValue = isRecord(value.planner) ? value.planner : null;
  const completed = readCompletedDays(plannerValue?.completedDays);
  const plannerUpdatedAt = readDateTime(plannerValue?.updatedAt);
  const weekKey = getWeekKey(
    plannerUpdatedAt ? new Date(plannerUpdatedAt) : undefined,
  );
  const weeks: Record<string, PlannerWeek> =
    completed.completedDays.length > 0
      ? {
          [weekKey]: {
            completedDays: completed.completedDays,
            updatedAt: plannerUpdatedAt,
          },
        }
      : {};

  const sessions = normalizeSessions(value.sessions);
  const difficulties = normalizeDifficulties(value.difficulties);
  const assessment = normalizeAssessment(value.selfAssessment);
  const updatedAt = readDateTime(value.updatedAt);

  return {
    state: {
      schemaVersion: 2,
      planner: {
        weeks,
        updatedAt: plannerUpdatedAt,
      },
      sessions: sessions.sessions,
      difficulties: difficulties.difficulties,
      selfAssessment: assessment.selfAssessment,
      updatedAt,
    },
    repaired:
      !plannerValue ||
      completed.repaired ||
      (plannerValue.updatedAt !== null && !plannerUpdatedAt) ||
      sessions.repaired ||
      difficulties.repaired ||
      assessment.repaired ||
      (value.updatedAt !== null && !updatedAt),
  };
}

function backupCorruptData(raw: string, key: string): void {
  try {
    window.localStorage.setItem(key, raw);
  } catch {
    return;
  }
}

export function loadProtocolState(): LoadProtocolResult {
  const initialState = createInitialState();

  let raw: string | null;
  let isLegacy = false;

  try {
    raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      isLegacy = Boolean(raw);
    }
  } catch {
    return {
      state: initialState,
      notice:
        "El almacenamiento local no está disponible. Los cambios funcionarán durante esta visita, pero no se conservarán al recargar.",
      level: "error",
    };
  }

  if (!raw) {
    return { state: initialState, notice: null, level: null };
  }

  const backupKey = isLegacy ? LEGACY_CORRUPT_STORAGE_KEY : CORRUPT_STORAGE_KEY;

  try {
    const normalized = isLegacy
      ? migrateLegacyState(JSON.parse(raw) as unknown)
      : normalizeProtocolState(JSON.parse(raw) as unknown);

    if (!normalized) {
      backupCorruptData(raw, backupKey);
      return {
        state: initialState,
        notice:
          "Los datos guardados no se pudieron interpretar. Se inició un seguimiento vacío y se conservó una copia para diagnóstico.",
        level: "error",
      };
    }

    if (normalized.repaired) {
      backupCorruptData(raw, backupKey);
      return {
        state: normalized.state,
        notice:
          "Algunos datos guardados no tenían el formato esperado. Se conservaron únicamente los registros válidos.",
        level: "warning",
      };
    }

    return { state: normalized.state, notice: null, level: null };
  } catch {
    backupCorruptData(raw, backupKey);
    return {
      state: initialState,
      notice:
        "Los datos guardados estaban dañados. Se inició un seguimiento vacío y se conservó una copia para diagnóstico.",
      level: "error",
    };
  }
}

export function saveProtocolState(
  state: ProtocolStateV2,
): StorageOperationResult {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        "No se pudieron guardar los cambios en este navegador. Revisa el espacio disponible o la configuración de privacidad.",
    };
  }
}

export function clearProtocolStorage(): StorageOperationResult {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    window.localStorage.removeItem(CORRUPT_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_CORRUPT_STORAGE_KEY);
    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        "No se pudieron eliminar todos los datos locales. El seguimiento visible sí se reinició.",
    };
  }
}

export { createInitialState };
