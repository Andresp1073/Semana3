import { selfAssessmentQuestions } from "../data/evaluation";
import {
  DIFFICULTY_STATUSES,
  TRACKING_DAY_IDS,
  type AssessmentAnswer,
  type DifficultyEntry,
  type DifficultyStatus,
  type ProtocolStateV1,
  type StudySession,
  type TrackingDayId,
} from "../types/tracking";
import {
  isFutureDate,
  isValidDateInput,
  isValidDateTime,
} from "../utils/date";

export const STORAGE_KEY = "protocolo.gestion.v1";
export const CORRUPT_STORAGE_KEY = "protocolo.gestion.v1.corrupt";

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
  state: ProtocolStateV1;
  notice: string | null;
  level: StorageNoticeLevel | null;
}

interface NormalizedState {
  state: ProtocolStateV1;
  repaired: boolean;
}

function createInitialState(): ProtocolStateV1 {
  return {
    schemaVersion: 1,
    planner: {
      completedDays: [],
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
  if (!isRecord(value) || value.schemaVersion !== 1) {
    return null;
  }

  let repaired = false;

  const plannerValue = isRecord(value.planner) ? value.planner : null;
  if (!plannerValue) {
    repaired = true;
  }

  const completedDaysValue = plannerValue?.completedDays;
  if (!Array.isArray(completedDaysValue)) {
    repaired = true;
  }

  const completedDays = Array.isArray(completedDaysValue)
    ? TRACKING_DAY_IDS.filter((day) =>
        completedDaysValue.some((candidate) => candidate === day),
      )
    : [];

  if (
    Array.isArray(completedDaysValue) &&
    completedDaysValue.some((candidate) => !isTrackingDay(candidate))
  ) {
    repaired = true;
  }

  const plannerUpdatedAt = readDateTime(plannerValue?.updatedAt);
  if (plannerValue?.updatedAt !== null && !plannerUpdatedAt) {
    repaired = true;
  }

  const sessions = normalizeSessions(value.sessions);
  const difficulties = normalizeDifficulties(value.difficulties);
  const assessment = normalizeAssessment(value.selfAssessment);
  const updatedAt = readDateTime(value.updatedAt);

  repaired =
    repaired ||
    sessions.repaired ||
    difficulties.repaired ||
    assessment.repaired ||
    (value.updatedAt !== null && !updatedAt);

  return {
    state: {
      schemaVersion: 1,
      planner: {
        completedDays,
        updatedAt: plannerUpdatedAt,
      },
      sessions: sessions.sessions,
      difficulties: difficulties.difficulties,
      selfAssessment: assessment.selfAssessment,
      updatedAt,
    },
    repaired,
  };
}

function backupCorruptData(raw: string): void {
  try {
    window.localStorage.setItem(CORRUPT_STORAGE_KEY, raw);
  } catch {
    return;
  }
}

export function loadProtocolState(): LoadProtocolResult {
  const initialState = createInitialState();

  let raw: string | null;

  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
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

  try {
    const normalized = normalizeProtocolState(JSON.parse(raw) as unknown);

    if (!normalized) {
      backupCorruptData(raw);
      return {
        state: initialState,
        notice:
          "Los datos guardados no se pudieron interpretar. Se inició un seguimiento vacío y se conservó una copia para diagnóstico.",
        level: "error",
      };
    }

    if (normalized.repaired) {
      backupCorruptData(raw);
      return {
        state: normalized.state,
        notice:
          "Algunos datos guardados no tenían el formato esperado. Se conservaron únicamente los registros válidos.",
        level: "warning",
      };
    }

    return { state: normalized.state, notice: null, level: null };
  } catch {
    backupCorruptData(raw);
    return {
      state: initialState,
      notice:
        "Los datos guardados estaban dañados. Se inició un seguimiento vacío y se conservó una copia para diagnóstico.",
      level: "error",
    };
  }
}

export function saveProtocolState(
  state: ProtocolStateV1,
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
    window.localStorage.removeItem(CORRUPT_STORAGE_KEY);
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
