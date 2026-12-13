import { createContext, useContext } from "react";
import type {
  DifficultyInput,
  ProtocolStateV2,
  StudySessionInput,
  TrackingDayId,
} from "../types/tracking";
import type { StorageNoticeLevel } from "./protocolStorage";

export interface StorageNotice {
  level: StorageNoticeLevel;
  message: string;
}

export interface ProtocolContextValue {
  state: ProtocolStateV2;
  storageNotice: StorageNotice | null;
  resetToken: number;
  dismissStorageNotice: () => void;
  togglePlannerDay: (day: TrackingDayId) => void;
  addSession: (input: StudySessionInput) => void;
  deleteSession: (id: string) => void;
  addDifficulty: (input: DifficultyInput) => void;
  updateDifficulty: (id: string, input: DifficultyInput) => void;
  deleteDifficulty: (id: string) => void;
  saveSelfAssessment: (answers: Record<string, string>) => void;
  resetTracking: () => void;
}

export const ProtocolDataContext = createContext<ProtocolContextValue | null>(
  null,
);

export function useProtocolData(): ProtocolContextValue {
  const context = useContext(ProtocolDataContext);

  if (!context) {
    throw new Error("useProtocolData debe usarse dentro de ProtocolDataProvider.");
  }

  return context;
}
