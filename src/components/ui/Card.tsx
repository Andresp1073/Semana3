import type { HTMLAttributes, ReactNode } from "react";
import { classNames } from "../../utils/classNames";
import styles from "./Card.module.css";

type CardTone = "default" | "muted" | "accent";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  interactive?: boolean;
  children: ReactNode;
}

export function Card({
  tone = "default",
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={classNames(
        styles.card,
        styles[tone],
        interactive && styles.interactive,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
