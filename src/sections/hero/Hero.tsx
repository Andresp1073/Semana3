import {
  ArrowDownRight,
  Database,
  GraduationCap,
  Info,
  Layers,
  Target,
  UserRound,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { heroContent, heroHighlights, siteIdentity } from "../../data/site";
import styles from "./Hero.module.css";

const highlightIcons = [Layers, Target, Database];

export function Hero() {
  return (
    <section
      id="inicio"
      className={styles.hero}
      aria-labelledby="inicio-title"
    >
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Protocolo personal · {siteIdentity.shortCourse}
            </p>

            <h1 id="inicio-title" className={styles.title}>
              {heroContent.title}
            </h1>

            <p className={styles.subtitle}>{heroContent.subtitle}</p>

            <p className={styles.purpose}>{heroContent.purpose}</p>

            <div className={styles.actions}>
              <Button
                href="#tiempo"
                size="lg"
                trailingIcon={<ArrowDownRight size={18} />}
              >
                {heroContent.primaryAction}
              </Button>
              <Button
                href="#metas"
                variant="secondary"
                size="lg"
                leadingIcon={<Target size={18} />}
              >
                {heroContent.secondaryAction}
              </Button>
            </div>

            <p className={styles.individual}>
              <UserRound size={15} aria-hidden="true" />
              Desarrollo individual · {siteIdentity.university}
            </p>
          </div>

          <aside className={styles.panel} aria-labelledby="ficha-title">
            <div className={styles.panelTop}>
              <span className={styles.panelTag}>Ficha del protocolo</span>
              <GraduationCap
                size={26}
                strokeWidth={1.7}
                aria-hidden="true"
                className={styles.panelIcon}
              />
            </div>

            <h2 id="ficha-title" className={styles.panelTitle}>
              Contexto académico
            </h2>

            <dl className={styles.details}>
              <div>
                <dt>Curso</dt>
                <dd>{siteIdentity.course}</dd>
              </div>
              <div>
                <dt>Programa</dt>
                <dd>{siteIdentity.program}</dd>
              </div>
              <div>
                <dt>Autor</dt>
                <dd>{siteIdentity.author}</dd>
              </div>
              <div>
                <dt>Universidad</dt>
                <dd>{siteIdentity.university}</dd>
              </div>
              <div>
                <dt>Proyecto integrador</dt>
                <dd>{siteIdentity.project}</dd>
              </div>
              <div>
                <dt>Modalidad</dt>
                <dd className={styles.modality}>
                  <UserRound size={14} aria-hidden="true" />
                  {siteIdentity.modality}
                </dd>
              </div>
            </dl>

            <p className={styles.panelNote}>
              <Info size={15} aria-hidden="true" />
              El protocolo se aplica a la formación universitaria y al desarrollo
              del proyecto integrador.
            </p>
          </aside>
        </div>

        <ul className={styles.highlights}>
          {heroHighlights.map((highlight, index) => {
            const Icon = highlightIcons[index] ?? Layers;

            return (
              <li key={highlight.title} className={styles.highlight}>
                <span className={styles.highlightIcon} aria-hidden="true">
                  <Icon size={19} />
                </span>
                <span>
                  <span className={styles.highlightTitle}>
                    {highlight.title}
                  </span>
                  <span className={styles.highlightDetail}>
                    {highlight.detail}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
