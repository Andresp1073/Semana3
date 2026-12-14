import { ArrowUp } from "lucide-react";
import styles from "./BackToStart.module.css";

export function BackToStart() {
  return (
    <a className={styles.button} href="#inicio">
      <ArrowUp size={17} aria-hidden="true" />
      <span>Volver al inicio</span>
    </a>
  );
}
