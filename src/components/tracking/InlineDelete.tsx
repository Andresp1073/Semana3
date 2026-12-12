import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import styles from "./InlineDelete.module.css";

interface InlineDeleteProps {
  itemLabel: string;
  onConfirm: () => void;
}

export function InlineDelete({ itemLabel, onConfirm }: InlineDeleteProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleCancel = () => {
    setIsConfirming(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  if (isConfirming) {
    return (
      <div
        className={styles.confirm}
        role="group"
        aria-label={`Confirmar eliminación de ${itemLabel}`}
      >
        <span className={styles.question}>¿Eliminar?</span>
        <button
          type="button"
          className={styles.danger}
          onClick={onConfirm}
          autoFocus
        >
          Sí, eliminar
        </button>
        <button type="button" className={styles.cancel} onClick={handleCancel}>
          Cancelar
        </button>
      </div>
    );
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      className={styles.trigger}
      onClick={() => setIsConfirming(true)}
      aria-label={`Eliminar ${itemLabel}`}
    >
      <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
      Eliminar
    </button>
  );
}
