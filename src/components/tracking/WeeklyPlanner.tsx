import { useEffect, useState } from "react";
import { CalendarCheck2, Check, Circle, History, Info } from "lucide-react";
import { weeklyPlan } from "../../data/time";
import { useProtocolData } from "../../state/protocolContext";
import type { PlannerWeek, TrackingDayId } from "../../types/tracking";
import { classNames } from "../../utils/classNames";
import { formatWeekRange, getWeekKey } from "../../utils/date";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { ProgressIndicator } from "../ui/ProgressIndicator";
import styles from "./WeeklyPlanner.module.css";

const emptyWeek: PlannerWeek = {
  completedDays: [],
  updatedAt: null,
};

function useCurrentWeekKey(): string {
  const [weekKey, setWeekKey] = useState(getWeekKey);

  useEffect(() => {
    const syncWeek = () => setWeekKey(getWeekKey());
    const now = new Date();
    const daysUntilMonday = (8 - now.getDay()) % 7 || 7;
    const nextMonday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + daysUntilMonday,
    );
    const timeoutId = window.setTimeout(
      syncWeek,
      Math.max(1000, nextMonday.getTime() - now.getTime() + 1000),
    );

    window.addEventListener("focus", syncWeek);
    document.addEventListener("visibilitychange", syncWeek);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("focus", syncWeek);
      document.removeEventListener("visibilitychange", syncWeek);
    };
  }, [weekKey]);

  return weekKey;
}

export function WeeklyPlanner() {
  const { state, togglePlannerDay } = useProtocolData();
  const weekKey = useCurrentWeekKey();
  const currentWeek = state.planner.weeks[weekKey] ?? emptyWeek;
  const completedCount = currentWeek.completedDays.length;
  const remaining = weeklyPlan.length - completedCount;
  const previousWeeks = Object.entries(state.planner.weeks)
    .filter(
      ([key, week]) => key !== weekKey && week.completedDays.length > 0,
    )
    .sort(([first], [second]) => second.localeCompare(first));
  const progressHint =
    completedCount === 0
      ? "Aún no has marcado actividades de esta semana."
      : remaining === 0
        ? "Las cinco actividades están marcadas como realizadas."
        : `${remaining} ${remaining === 1 ? "actividad pendiente" : "actividades pendientes"}.`;

  return (
    <Card className={styles.planner}>
      <div className={styles.heading}>
        <span className={styles.iconWrap} aria-hidden="true">
          <CalendarCheck2 size={22} strokeWidth={1.8} />
        </span>
        <div>
          <Badge tone="primary">Seguimiento personal</Badge>
          <h3 id="planner-title" className={styles.title}>
            Planificador semanal
          </h3>
          <p className={styles.text}>
            Marca únicamente las actividades que completaste. Estas marcas no
            modifican la propuesta académica ni se generan automáticamente.
          </p>
        </div>
      </div>

      <div className={styles.progressBlock}>
        <ProgressIndicator
          value={completedCount}
          max={weeklyPlan.length}
          label="Actividades semanales completadas"
          hint={progressHint}
        />
        <span className={styles.weekMeta}>
          <span className={styles.weekCurrent}>Semana actual</span>
          <span className={styles.weekLabel}>{formatWeekRange(weekKey)}</span>
        </span>
      </div>

      <ul className={styles.list}>
        {weeklyPlan.map((day) => {
          const dayId = day.id as TrackingDayId;
          const isCompleted = currentWeek.completedDays.includes(dayId);

          return (
            <li key={day.id} className={styles.item}>
              <div className={styles.itemBody}>
                <div className={styles.dayLine}>
                  <span className={styles.day}>{day.day}</span>
                  <span className={styles.duration}>{day.duration}</span>
                </div>
                <p className={styles.activity}>{day.activity}</p>
                <p className={styles.detail}>
                  <strong>Técnica:</strong> {day.technique}
                </p>
                <p className={styles.detail}>
                  <strong>Resultado esperado:</strong> {day.expected}
                </p>
              </div>
              <button
                type="button"
                className={classNames(
                  styles.toggle,
                  isCompleted && styles.completed,
                )}
                aria-pressed={isCompleted}
                aria-label={`${isCompleted ? "Desmarcar" : "Marcar"} ${day.day}: ${day.activity}`}
                onClick={() => togglePlannerDay(dayId)}
              >
                {isCompleted ? (
                  <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                ) : (
                  <Circle size={15} strokeWidth={1.8} aria-hidden="true" />
                )}
                {isCompleted ? "Realizada" : "Marcar"}
              </button>
            </li>
          );
        })}
      </ul>

      <p className={styles.note}>
        <Info size={15} aria-hidden="true" />
        El avance se guarda en este navegador y se separa por semana. Puedes
        desmarcar una actividad si necesitas corregir el registro actual.
      </p>

      {previousWeeks.length > 0 ? (
        <details className={styles.history}>
          <summary className={styles.historySummary}>
            <span className={styles.historyTitle}>
              <History size={16} strokeWidth={1.9} aria-hidden="true" />
              Historial semanal
            </span>
            <span className={styles.historyCount}>
              {previousWeeks.length}{" "}
              {previousWeeks.length === 1 ? "semana" : "semanas"}
            </span>
          </summary>
          <ul className={styles.historyList}>
            {previousWeeks.map(([key, week]) => (
              <li key={key} className={styles.historyItem}>
                <span className={styles.historyRange}>
                  {formatWeekRange(key)}
                </span>
                <span className={styles.historyProgress}>
                  {week.completedDays.length} de {weeklyPlan.length} actividades
                </span>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </Card>
  );
}
