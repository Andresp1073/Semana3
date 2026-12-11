import { ArrowRight, RefreshCw } from "lucide-react";
import type { CycleStep } from "../../types/content";
import styles from "./Cycle.module.css";

interface CycleProps {
  steps: CycleStep[];
  loopLabel: string;
}

export function Cycle({ steps, loopLabel }: CycleProps) {
  return (
    <div className={styles.wrapper}>
      <ol className={styles.cycle}>
        {steps.map((step) => (
          <li key={step.id} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {step.number}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.detail}>{step.detail}</p>
            <ArrowRight
              size={18}
              strokeWidth={1.8}
              aria-hidden="true"
              className={styles.arrow}
            />
          </li>
        ))}
      </ol>
      <p className={styles.loop}>
        <RefreshCw size={15} aria-hidden="true" />
        {loopLabel}
      </p>
    </div>
  );
}
