import { useCallback, useEffect, useState, type ReactNode } from "react";
import { selfAssessmentQuestions } from "../data/evaluation";
import type {
  DifficultyEntry,
  DifficultyInput,
  ProtocolStateV2,
  StudySession,
  StudySessionInput,
  TrackingDayId,
} from "../types/tracking";
import { getWeekKey } from "../utils/date";
import {
  ProtocolDataContext,
  type StorageNotice,
} from "./protocolContext";
import {
  clearProtocolStorage,
  createInitialState,
  loadProtocolState,
  saveProtocolState,
} from "./protocolStorage";

interface ProtocolDataProviderProps {
  children: ReactNode;
}

function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ProtocolDataProvider({ children }: ProtocolDataProviderProps) {
  const [initialLoad] = useState(loadProtocolState);
  const [state, setState] = useState<ProtocolStateV2>(initialLoad.state);
  const [storageNotice, setStorageNotice] = useState<StorageNotice | null>(
    initialLoad.notice && initialLoad.level
      ? { level: initialLoad.level, message: initialLoad.notice }
      : null,
  );
  const [resetToken, setResetToken] = useState(0);

  useEffect(() => {
    const result = saveProtocolState(state);

    if (!result.ok) {
      queueMicrotask(() => {
        setStorageNotice({
          level: "error",
          message:
            result.message ??
            "No se pudieron guardar los cambios en este navegador.",
        });
      });
    }
  }, [state]);

  const dismissStorageNotice = useCallback(() => {
    setStorageNotice(null);
  }, []);

  const togglePlannerDay = useCallback((day: TrackingDayId) => {
    setState((current) => {
      const now = new Date().toISOString();
      const weekKey = getWeekKey();
      const currentWeek = current.planner.weeks[weekKey];
      const currentDays = currentWeek?.completedDays ?? [];
      const isCompleted = currentDays.includes(day);
      const completedDays = isCompleted
        ? currentDays.filter((item) => item !== day)
        : [...currentDays, day];
      const weeks = { ...current.planner.weeks };

      if (completedDays.length > 0) {
        weeks[weekKey] = {
          completedDays,
          updatedAt: now,
        };
      } else {
        delete weeks[weekKey];
      }

      return {
        ...current,
        planner: {
          weeks,
          updatedAt: now,
        },
        updatedAt: now,
      };
    });
  }, []);

  const addSession = useCallback((input: StudySessionInput) => {
    setState((current) => {
      const now = new Date().toISOString();
      const session: StudySession = {
        id: createId("sesion"),
        date: input.date,
        note: input.note,
        createdAt: now,
      };

      return {
        ...current,
        sessions: [...current.sessions, session],
        updatedAt: now,
      };
    });
  }, []);

  const deleteSession = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      sessions: current.sessions.filter((session) => session.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const addDifficulty = useCallback((input: DifficultyInput) => {
    setState((current) => {
      const now = new Date().toISOString();
      const entry: DifficultyEntry = {
        id: createId("dificultad"),
        difficulty: input.difficulty,
        related: input.related,
        improvement: input.improvement,
        status: input.status,
        createdAt: now,
        updatedAt: now,
      };

      return {
        ...current,
        difficulties: [...current.difficulties, entry],
        updatedAt: now,
      };
    });
  }, []);

  const updateDifficulty = useCallback(
    (id: string, input: DifficultyInput) => {
      setState((current) => {
        const now = new Date().toISOString();

        return {
          ...current,
          difficulties: current.difficulties.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  difficulty: input.difficulty,
                  related: input.related,
                  improvement: input.improvement,
                  status: input.status,
                  updatedAt: now,
                }
              : entry,
          ),
          updatedAt: now,
        };
      });
    },
    [],
  );

  const deleteDifficulty = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      difficulties: current.difficulties.filter((entry) => entry.id !== id),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const saveSelfAssessment = useCallback(
    (answers: Record<string, string>) => {
      setState((current) => {
        const now = new Date().toISOString();
        const selfAssessment = { ...current.selfAssessment };

        for (const question of selfAssessmentQuestions) {
          const answer = (answers[question.id] ?? "").trim();
          const previous = current.selfAssessment[question.id];

          selfAssessment[question.id] = {
            answer,
            updatedAt:
              previous && previous.answer === answer ? previous.updatedAt : now,
          };
        }

        return {
          ...current,
          selfAssessment,
          updatedAt: now,
        };
      });
    },
    [],
  );

  const resetTracking = useCallback(() => {
    const result = clearProtocolStorage();
    setState(createInitialState());
    setResetToken((current) => current + 1);

    if (!result.ok) {
      setStorageNotice({
        level: "error",
        message:
          result.message ??
          "No se pudieron eliminar todos los datos locales.",
      });
      return;
    }

    setStorageNotice(null);
  }, []);

  return (
    <ProtocolDataContext.Provider
      value={{
        state,
        storageNotice,
        resetToken,
        dismissStorageNotice,
        togglePlannerDay,
        addSession,
        deleteSession,
        addDifficulty,
        updateDifficulty,
        deleteDifficulty,
        saveSelfAssessment,
        resetTracking,
      }}
    >
      {children}
    </ProtocolDataContext.Provider>
  );
}
