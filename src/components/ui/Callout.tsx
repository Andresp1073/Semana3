import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, Lightbulb } from "lucide-react";
import { classNames } from "../../utils/classNames";
import styles from "./Callout.module.css";

type CalloutTone = "info" | "warning" | "success" | "idea";

const icons = {
  info: Info,
  warning: AlertCircle,
  success: CheckCircle2,
  idea: Lightbulb,
};

interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
}

export function Callout({ tone = "info", title, children }: CalloutProps) {
  const Icon = icons[tone];

  return (
    <div className={classNames(styles.callout, styles[tone])}>
      <Icon size={19} strokeWidth={1.9} aria-hidden="true" className={styles.icon} />
      <div className={styles.content}>
        {title ? <p className={styles.title}>{title}</p> : null}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
