import styles from "./GeniallyBadge.module.css";

export function GeniallyBadge() {
  return (
    <a
      className={styles.badge}
      href="https://genially.com/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visitar Genially (se abre en una pestaña nueva)"
    >
      <img src="https://genially.com/favicon.svg" alt="" />
    </a>
  );
}
