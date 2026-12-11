import type { ReactNode } from "react";
import { classNames } from "../../utils/classNames";
import styles from "./Badge.module.css";

type BadgeTone = "primary" | "neutral" | "success" | "warning";

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

export function Badge({ tone = "primary", children }: BadgeProps) {
  return (
    <span className={classNames(styles.badge, styles[tone])}>{children}</span>
  );
}
