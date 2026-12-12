import type { ReactNode } from "react";
import { classNames } from "../../utils/classNames";
import styles from "./SectionContainer.module.css";

interface SectionContainerProps {
  id: string;
  number: number;
  title: string;
  description: string;
  tone?: "default" | "muted";
  children: ReactNode;
}

export function SectionContainer({
  id,
  number,
  title,
  description,
  tone = "default",
  children,
}: SectionContainerProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      className={classNames(styles.section, tone === "muted" && styles.muted)}
      aria-labelledby={headingId}
    >
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            Sección {String(number).padStart(2, "0")}
          </p>
          <h1 id={headingId} className={styles.title}>
            {title}
          </h1>
          <p className={styles.description}>{description}</p>
        </header>
        <h2 className="visuallyHidden">Contenido de la sección</h2>
        {children}
      </div>
    </section>
  );
}
