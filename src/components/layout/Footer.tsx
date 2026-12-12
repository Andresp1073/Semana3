import { ArrowUp, GraduationCap, UserRound } from "lucide-react";
import { TrackingReset } from "../tracking/TrackingReset";
import { siteIdentity } from "../../data/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <div className={styles.brand}>
              <span className={styles.brandIcon} aria-hidden="true">
                <GraduationCap size={20} strokeWidth={1.9} />
              </span>
              <span className={styles.brandTitle}>Protocolo de aprendizaje</span>
            </div>
            <p className={styles.brandText}>
              Gestión del tiempo y metas de aprendizaje para fortalecer el
              trabajo académico autónomo.
            </p>
          </div>

          <div>
            <h2 className={styles.columnTitle}>Contexto académico</h2>
            <ul className={styles.list}>
              <li>{siteIdentity.course}</li>
              <li>{siteIdentity.program}</li>
              <li>{siteIdentity.university}</li>
            </ul>
          </div>

          <div>
            <h2 className={styles.columnTitle}>Proyecto integrador</h2>
            <p className={styles.project}>{siteIdentity.project}</p>
            <p className={styles.modality}>
              <UserRound size={16} aria-hidden="true" />
              {siteIdentity.modality}
            </p>
          </div>
        </div>

        <TrackingReset />

        <div className={styles.bottom}>
          <p>Contenido académico · Fase 4</p>
          <p>
            {siteIdentity.author} · {siteIdentity.university}
          </p>
          <a href="#inicio" className={styles.backToTop}>
            Volver al inicio
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
