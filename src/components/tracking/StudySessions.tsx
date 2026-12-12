import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, NotebookPen } from "lucide-react";
import { useProtocolData } from "../../state/protocolContext";
import {
  formatDateLabel,
  formatDateTimeLabel,
  formatWeekRange,
  isDateInCurrentWeek,
  isFutureDate,
  isValidDateInput,
  toDateInputValue,
} from "../../utils/date";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { ProgressIndicator } from "../ui/ProgressIndicator";
import { InlineDelete } from "./InlineDelete";
import styles from "./StudySessions.module.css";

const NOTE_LIMIT = 800;

export function StudySessions() {
  const { resetToken } = useProtocolData();
  return <StudySessionsContent key={resetToken} />;
}

function StudySessionsContent() {
  const { state, addSession, deleteSession } = useProtocolData();
  const [date, setDate] = useState(toDateInputValue);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const dateId = useId();
  const noteId = useId();
  const errorId = useId();
  const statusId = useId();

  const weeklyCount = state.sessions.filter((session) =>
    isDateInCurrentWeek(session.date),
  ).length;
  const totalCount = state.sessions.length;
  const sortedSessions = [...state.sessions].sort(
    (a, b) =>
      b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt),
  );
  const visibleSessions = sortedSessions.slice(0, 8);
  const today = toDateInputValue();
  const progressHint =
    weeklyCount >= 5
      ? "La referencia de cinco sesiones semanales está alcanzada."
      : `${5 - weeklyCount} ${5 - weeklyCount === 1 ? "sesión pendiente" : "sesiones pendientes"} para la referencia semanal.`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedNote = note.trim();

    if (!isValidDateInput(date)) {
      setStatus(null);
      setError("Selecciona una fecha válida.");
      return;
    }

    if (isFutureDate(date)) {
      setStatus(null);
      setError("No puedes registrar una sesión con fecha futura.");
      return;
    }

    if (!trimmedNote) {
      setStatus(null);
      setError("Escribe una nota breve sobre lo que completaste.");
      return;
    }

    addSession({ date, note: trimmedNote });
    setNote("");
    setError(null);
    setStatus("Sesión registrada en el historial local.");
  };

  return (
    <Card className={styles.sessions}>
      <div className={styles.heading}>
        <span className={styles.iconWrap} aria-hidden="true">
          <NotebookPen size={22} strokeWidth={1.8} />
        </span>
        <div>
          <Badge tone="success">Meta SMART</Badge>
          <h3 className={styles.title}>Registro de sesiones</h3>
          <p className={styles.text}>
            Registra una sesión cuando realmente la hayas realizado. El avance
            semanal se calcula con las fechas registradas, no con intenciones.
          </p>
        </div>
      </div>

      <div className={styles.progressBlock}>
        <ProgressIndicator
          value={Math.min(weeklyCount, 5)}
          max={5}
          label="Avance semanal de la meta SMART"
          hint={progressHint}
        />
        <div className={styles.stats}>
          <span>
            <strong>{weeklyCount}/5</strong>
            sesiones esta semana
          </span>
          <span>
            <strong>{totalCount}</strong>
            {totalCount === 1 ? "sesión total" : "sesiones totales"}
          </span>
          <span className={styles.weekLabel}>{formatWeekRange()}</span>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor={dateId}>Fecha de la sesión</label>
            <input
              id={dateId}
              type="date"
              value={date}
              max={today}
              onChange={(event) => {
                setDate(event.target.value);
                setError(null);
                setStatus(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : status ? statusId : undefined}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor={noteId}>Nota de cierre</label>
            <textarea
              id={noteId}
              value={note}
              rows={3}
              maxLength={NOTE_LIMIT}
              placeholder="Qué completaste y cuál es el siguiente paso."
              onChange={(event) => {
                setNote(event.target.value);
                setError(null);
                setStatus(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : status ? statusId : undefined}
            />
          </div>
        </div>
        <div className={styles.actions}>
          <button type="submit" className={styles.submit}>
            <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
            Registrar sesión
          </button>
          <span className={styles.counter}>
            {note.length}/{NOTE_LIMIT}
          </span>
        </div>
        {error ? (
          <p id={errorId} className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
        {status ? (
          <p id={statusId} className={styles.status} role="status">
            {status}
          </p>
        ) : null}
      </form>

      <div className={styles.history}>
        <div className={styles.historyHeading}>
          <h4>Historial registrado</h4>
          <span>
            {totalCount > 0
              ? `Mostrando ${Math.min(totalCount, 8)} de ${totalCount}`
              : "Sin registros"}
          </span>
        </div>

        {totalCount === 0 ? (
          <p className={styles.empty}>
            Aún no hay sesiones registradas. El contador permanece en cero hasta
            que registres la primera.
          </p>
        ) : (
          <ul className={styles.list}>
            {visibleSessions.map((session) => (
              <li key={session.id} className={styles.item}>
                <div className={styles.itemBody}>
                  <p className={styles.dateLabel}>
                    {formatDateLabel(session.date)}
                  </p>
                  <p className={styles.noteText}>{session.note}</p>
                  <p className={styles.meta}>
                    Registrado el {formatDateTimeLabel(session.createdAt)}
                  </p>
                </div>
                <InlineDelete
                  itemLabel={`la sesión del ${formatDateLabel(session.date)}`}
                  onConfirm={() => deleteSession(session.id)}
                />
              </li>
            ))}
          </ul>
        )}

        {totalCount > 8 ? (
          <p className={styles.limitNote}>
            El historial completo permanece guardado en este navegador; aquí se
            muestran los ocho registros más recientes.
          </p>
        ) : null}
      </div>
    </Card>
  );
}
