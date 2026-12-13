import { useId } from "react";
import { classNames } from "../../utils/classNames";
import styles from "./ProgressIndicator.module.css";

interface ProgressIndicatorProps {
  value: number;
  max?: number;
  label: string;
  hint?: string;
}

export function ProgressIndicator({
  value,
  max = 100,
  label,
  hint,
}: ProgressIndicatorProps) {
  const hintId = useId();
  const safeMax = max > 0 ? max : 1;
  const clampedValue = Math.min(Math.max(value, 0), safeMax);
  const percentage = Math.round((clampedValue / safeMax) * 100);
  const isComplete = percentage === 100;

  return (
    <div className={styles.progress}>
      <div className={styles.header}>
        <span>{label}</span>
        <span className={styles.percent}>{percentage}%</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clampedValue}
        aria-valuetext={`${percentage}% completado`}
        aria-describedby={hint ? hintId : undefined}
      >
        <span
          className={classNames(styles.fill, isComplete && styles.complete)}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {hint ? (
        <p id={hintId} className={styles.hint} aria-live="polite">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
