import { useRef, useState } from "react";
import { RotateCcw, ShieldAlert } from "lucide-react";
import { useProtocolData } from "../../state/protocolContext";
import styles from "./TrackingReset.module.css";

export function TrackingReset() {
  const { resetTracking } = useProtocolData();
  const [isConfirming, setIsConfirming] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const focusTrigger = () => {
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleReset = () => {
    resetTracking();
    setIsConfirming(false);
    setFeedback(
      "Seguimiento reiniciado. Se eliminaron las marcas, sesiones, dificultades y respuestas guardadas en este navegador.",
    );
    focusTrigger();
  };

  const handleCancel = () => {
    setIsConfirming(false);
    focusTrigger();
  };

  return (
    <section className={styles.reset} aria-labelledby="tracking-reset-title">
      <div className={styles.text}>
        <h2 id="tracking-reset-title" className={styles.title}>
          Datos de seguimiento
        </h2>
        <p>
          El planificador, las sesiones, las dificultades y la autoevaluación se
          guardan solo en este navegador. Reiniciar no modifica el contenido
          académico del sitio.
        </p>
        {feedback ? (
          <p className={styles.feedback} role="status">
            {feedback}
          </p>
        ) : null}
      </div>

      {isConfirming ? (
        <div
          className={styles.confirm}
          role="group"
          aria-label="Confirmar el reinicio de los datos de seguimiento"
        >
          <p>
            <ShieldAlert size={17} aria-hidden="true" />
            ¿Eliminar todos los datos personales guardados?
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.confirmButton}
              onClick={handleReset}
              autoFocus
            >
              Sí, reiniciar
            </button>
            <button
              type="button"
              className={styles.cancel}
              onClick={handleCancel}
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          className={styles.trigger}
          onClick={() => {
            setIsConfirming(true);
            setFeedback(null);
          }}
        >
          <RotateCcw size={16} strokeWidth={1.9} aria-hidden="true" />
          Reiniciar seguimiento
        </button>
      )}
    </section>
  );
}
