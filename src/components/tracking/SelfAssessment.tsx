import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, ClipboardPenLine } from "lucide-react";
import { selfAssessmentQuestions } from "../../data/evaluation";
import { useProtocolData } from "../../state/protocolContext";
import type { AssessmentAnswer } from "../../types/tracking";
import { formatDateTimeLabel } from "../../utils/date";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import styles from "./SelfAssessment.module.css";

const ANSWER_LIMIT = 4000;

function createInitialAnswers(
  stored: Record<string, AssessmentAnswer>,
): Record<string, string> {
  const answers: Record<string, string> = {};

  for (const question of selfAssessmentQuestions) {
    answers[question.id] = stored[question.id]?.answer ?? "";
  }

  return answers;
}

export function SelfAssessment() {
  const { resetToken } = useProtocolData();
  return <SelfAssessmentContent key={resetToken} />;
}

function SelfAssessmentContent() {
  const { state, saveSelfAssessment } = useProtocolData();
  const [answers, setAnswers] = useState<Record<string, string>>(() =>
    createInitialAnswers(state.selfAssessment),
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const baseId = useId();

  const storedAnswers = state.selfAssessment;
  const isDirty = selfAssessmentQuestions.some((question) => {
    const current = (answers[question.id] ?? "").trim();
    const saved = storedAnswers[question.id]?.answer ?? "";
    return current !== saved;
  });
  const answeredCount = selfAssessmentQuestions.filter((question) =>
    (answers[question.id] ?? "").trim(),
  ).length;
  const savedTimes = selfAssessmentQuestions
    .map((question) => storedAnswers[question.id]?.updatedAt)
    .filter((value): value is string => Boolean(value))
    .sort((a, b) => b.localeCompare(a));
  const lastSaved = savedTimes[0] ?? null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveSelfAssessment(answers);
    setFeedback(
      "Respuestas guardadas. Se conservarán al recargar esta página en el mismo navegador.",
    );
  };

  return (
    <Card className={styles.assessment}>
      <div className={styles.heading}>
        <span className={styles.iconWrap} aria-hidden="true">
          <ClipboardPenLine size={22} strokeWidth={1.8} />
        </span>
        <div>
          <Badge tone="primary">Autoevaluación</Badge>
          <h3 className={styles.title}>Cinco preguntas de cierre</h3>
          <p className={styles.text}>
            Responde con honestidad y guarda tus respuestas. No se generan
            calificaciones ni se envían a otro servicio.
          </p>
          {lastSaved ? (
            <p className={styles.savedAt}>
              Última actualización: {formatDateTimeLabel(lastSaved)}
            </p>
          ) : null}
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <ol className={styles.questionList}>
          {selfAssessmentQuestions.map((item) => {
            const inputId = `${baseId}-${item.id}`;

            return (
              <li key={item.id}>
                <span className={styles.questionNumber} aria-hidden="true">
                  {item.number}
                </span>
                <div className={styles.questionBody}>
                  <label htmlFor={inputId} className={styles.question}>
                    {item.question}
                  </label>
                  <p className={styles.purpose}>{item.purpose}</p>
                  <textarea
                    id={inputId}
                    value={answers[item.id] ?? ""}
                    rows={3}
                    maxLength={ANSWER_LIMIT}
                    placeholder="Escribe una respuesta breve y concreta."
                    onChange={(event) => {
                      setAnswers((current) => ({
                        ...current,
                        [item.id]: event.target.value,
                      }));
                      setFeedback(null);
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ol>

        <div className={styles.actions}>
          <div className={styles.actionMain}>
            <button type="submit" className={styles.submit}>
              <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
              Guardar autoevaluación
            </button>
            {isDirty ? (
              <span className={styles.dirty}>Cambios sin guardar</span>
            ) : null}
          </div>
          <span className={styles.counter}>
            {answeredCount} de {selfAssessmentQuestions.length} respondidas
          </span>
        </div>

        {feedback ? (
          <p className={styles.feedback} role="status">
            {feedback}
          </p>
        ) : null}
      </form>
    </Card>
  );
}
