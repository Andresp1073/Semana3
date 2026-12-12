import { CalendarCheck2, Check, Circle, Info } from "lucide-react";
import { weeklyPlan } from "../../data/time";
import { useProtocolData } from "../../state/protocolContext";
import type { TrackingDayId } from "../../types/tracking";
import { classNames } from "../../utils/classNames";
import { formatWeekRange } from "../../utils/date";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { ProgressIndicator } from "../ui/ProgressIndicator";
import styles from "./WeeklyPlanner.module.css";

export function WeeklyPlanner() {
  const { state, togglePlannerDay } = useProtocolData();
  const completedCount = state.planner.completedDays.length;
  const remaining = weeklyPlan.length - completedCount;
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
        <span className={styles.weekLabel}>{formatWeekRange()}</span>
      </div>

      <ul className={styles.list}>
        {weeklyPlan.map((day) => {
          const dayId = day.id as TrackingDayId;
          const isCompleted = state.planner.completedDays.includes(dayId);

          return (
            <li key={day.id} className={styles.item}>
              <div className={styles.itemBody}>
                <div className={styles.dayLine}>
                  <span className={styles.day}>{day.day}</span>
                  <span className={styles.duration}>{day.duration}</span>
                </div>
                <p className={styles.activity}>{day.activity}</p>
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
        El avance se guarda en este navegador. Puedes desmarcar una actividad si
        necesitas corregir el registro.
      </p>
    </Card>
  );
}
