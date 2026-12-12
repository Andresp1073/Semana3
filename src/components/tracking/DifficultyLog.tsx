import { useId, useRef, useState, type FormEvent } from "react";
import { Pencil, Plus, TriangleAlert } from "lucide-react";
import { useProtocolData } from "../../state/protocolContext";
import {
  DIFFICULTY_STATUSES,
  type DifficultyEntry,
  type DifficultyStatus,
} from "../../types/tracking";
import { classNames } from "../../utils/classNames";
import { formatDateTimeLabel } from "../../utils/date";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { InlineDelete } from "./InlineDelete";
import styles from "./DifficultyLog.module.css";

const LIMITS = {
  difficulty: 700,
  related: 700,
  improvement: 1200,
} as const;

const STATUS_LABELS: Record<DifficultyStatus, string> = {
  pendiente: "Pendiente",
  "en-proceso": "En proceso",
  resuelta: "Resuelta",
};

interface DifficultyForm {
  difficulty: string;
  related: string;
  improvement: string;
  status: DifficultyStatus;
}

const EMPTY_FORM: DifficultyForm = {
  difficulty: "",
  related: "",
  improvement: "",
  status: "pendiente",
};

export function DifficultyLog() {
  const { resetToken } = useProtocolData();
  return <DifficultyLogContent key={resetToken} />;
}

function DifficultyLogContent() {
  const { state, addDifficulty, updateDifficulty, deleteDifficulty } =
    useProtocolData();
  const [form, setForm] = useState<DifficultyForm>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const difficultyId = useId();
  const relatedId = useId();
  const improvementId = useId();
  const statusId = useId();
  const errorId = useId();
  const feedbackId = useId();
  const difficultyRef = useRef<HTMLInputElement>(null);

  const counts: Record<DifficultyStatus, number> = {
    pendiente: 0,
    "en-proceso": 0,
    resuelta: 0,
  };

  for (const entry of state.difficulties) {
    counts[entry.status] += 1;
  }

  const sortedEntries = [...state.difficulties].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError(null);
    setFeedback(null);
  };

  const startEditing = (entry: DifficultyEntry) => {
    setEditingId(entry.id);
    setForm({
      difficulty: entry.difficulty,
      related: entry.related,
      improvement: entry.improvement,
      status: entry.status,
    });
    setError(null);
    setFeedback(null);
    requestAnimationFrame(() => difficultyRef.current?.focus());
  };

  const handleDelete = (entry: DifficultyEntry) => {
    deleteDifficulty(entry.id);

    if (editingId === entry.id) {
      setForm(EMPTY_FORM);
      setEditingId(null);
    }

    setError(null);
    setFeedback("Dificultad eliminada del registro.");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const difficulty = form.difficulty.trim();
    const related = form.related.trim();
    const improvement = form.improvement.trim();

    if (!difficulty || !related || !improvement) {
      setFeedback(null);
      setError(
        "Completa la dificultad, la situación relacionada y la acción de mejora.",
      );
      return;
    }

    const payload = {
      difficulty,
      related,
      improvement,
      status: form.status,
    };

    if (editingId) {
      updateDifficulty(editingId, payload);
      setFeedback("Dificultad actualizada.");
    } else {
      addDifficulty(payload);
      setFeedback("Dificultad registrada.");
    }

    setForm(EMPTY_FORM);
    setEditingId(null);
    setError(null);
  };

  return (
    <Card className={styles.log}>
      <div className={styles.heading}>
        <span className={styles.iconWrap} aria-hidden="true">
          <TriangleAlert size={22} strokeWidth={1.8} />
        </span>
        <div>
          <Badge tone="warning">Revisión semanal</Badge>
          <h3 className={styles.title}>Registro de dificultades</h3>
          <p className={styles.text}>
            Anota el obstáculo, la situación en la que apareció y la acción con
            la que responderás. El estado permite ver qué sigue abierto.
          </p>
        </div>
      </div>

      <div
        className={styles.counts}
        role="group"
        aria-label="Resumen por estado"
      >
        {DIFFICULTY_STATUSES.map((status) => (
          <span
            key={status}
            className={classNames(styles.statusPill, styles[status])}
          >
            <strong>{counts[status]}</strong>
            {STATUS_LABELS[status]}
          </span>
        ))}
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {editingId ? (
          <p className={styles.editingNote} role="status">
            Editando una dificultad registrada. Guarda los cambios o cancela la
            edición.
          </p>
        ) : null}

        <div className={styles.fields}>
          <div className={classNames(styles.field, styles.wide)}>
            <label htmlFor={difficultyId}>Dificultad</label>
            <input
              ref={difficultyRef}
              id={difficultyId}
              type="text"
              value={form.difficulty}
              maxLength={LIMITS.difficulty}
              placeholder="Ejemplo: no logré cerrar la sesión prevista."
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  difficulty: event.target.value,
                }));
                setError(null);
                setFeedback(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error ? errorId : feedback ? feedbackId : undefined
              }
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={relatedId}>Situación relacionada</label>
            <textarea
              id={relatedId}
              value={form.related}
              rows={3}
              maxLength={LIMITS.related}
              placeholder="Cuándo, dónde o durante qué actividad ocurrió."
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  related: event.target.value,
                }));
                setError(null);
                setFeedback(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error ? errorId : feedback ? feedbackId : undefined
              }
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={improvementId}>Acción de mejora</label>
            <textarea
              id={improvementId}
              value={form.improvement}
              rows={3}
              maxLength={LIMITS.improvement}
              placeholder="Qué harás de forma concreta la próxima vez."
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  improvement: event.target.value,
                }));
                setError(null);
                setFeedback(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error ? errorId : feedback ? feedbackId : undefined
              }
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={statusId}>Estado</label>
            <select
              id={statusId}
              value={form.status}
              onChange={(event) => {
                setForm((current) => ({
                  ...current,
                  status: event.target.value as DifficultyStatus,
                }));
                setError(null);
                setFeedback(null);
              }}
            >
              {DIFFICULTY_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.actions}>
          <div className={styles.actionButtons}>
            <button type="submit" className={styles.submit}>
              {editingId ? (
                <Pencil size={16} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Plus size={16} strokeWidth={2} aria-hidden="true" />
              )}
              {editingId ? "Guardar cambios" : "Agregar dificultad"}
            </button>
            {editingId ? (
              <button
                type="button"
                className={styles.cancel}
                onClick={resetForm}
              >
                Cancelar edición
              </button>
            ) : null}
          </div>
          <span className={styles.counter}>
            {form.difficulty.length}/{LIMITS.difficulty}
          </span>
        </div>

        {error ? (
          <p id={errorId} className={styles.error} role="alert">
            {error}
          </p>
        ) : null}
        {feedback ? (
          <p id={feedbackId} className={styles.feedback} role="status">
            {feedback}
          </p>
        ) : null}
      </form>

      <div className={styles.history}>
        <div className={styles.historyHeading}>
          <h4>Dificultades registradas</h4>
          <span>
            {state.difficulties.length === 0
              ? "Sin registros"
              : `${state.difficulties.length} ${state.difficulties.length === 1 ? "registro" : "registros"}`}
          </span>
        </div>

        {state.difficulties.length === 0 ? (
          <p className={styles.empty}>
            Aún no hay dificultades registradas. La lista permanece vacía hasta
            que agregues la primera.
          </p>
        ) : (
          <ul className={styles.list}>
            {sortedEntries.map((entry) => (
              <li key={entry.id} className={styles.entry}>
                <div className={styles.entryTop}>
                  <h5>{entry.difficulty}</h5>
                  <span
                    className={classNames(
                      styles.statusPill,
                      styles[entry.status],
                    )}
                  >
                    {STATUS_LABELS[entry.status]}
                  </span>
                </div>
                <dl className={styles.details}>
                  <div>
                    <dt>Situación relacionada</dt>
                    <dd>{entry.related}</dd>
                  </div>
                  <div>
                    <dt>Acción de mejora</dt>
                    <dd>{entry.improvement}</dd>
                  </div>
                </dl>
                <div className={styles.entryFooter}>
                  <span>
                    Actualizado el {formatDateTimeLabel(entry.updatedAt)}
                  </span>
                  <div className={styles.entryActions}>
                    <button
                      type="button"
                      className={styles.edit}
                      onClick={() => startEditing(entry)}
                      aria-label={`Editar la dificultad ${entry.difficulty}`}
                    >
                      <Pencil size={15} strokeWidth={1.9} aria-hidden="true" />
                      Editar
                    </button>
                    <InlineDelete
                      itemLabel={`la dificultad ${entry.difficulty}`}
                      onConfirm={() => handleDelete(entry)}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
