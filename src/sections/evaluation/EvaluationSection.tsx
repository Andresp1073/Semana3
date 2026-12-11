import {
  BookOpen,
  CheckCircle2,
  HelpCircle,
  RefreshCcw,
  Scale,
  Sparkles,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Callout } from "../../components/ui/Callout";
import { Card } from "../../components/ui/Card";
import { Cycle } from "../../components/ui/Cycle";
import { DataTable, type DataColumn } from "../../components/ui/DataTable";
import { SectionContainer } from "../../components/ui/SectionContainer";
import {
  closingIdeas,
  coEvaluationCriteria,
  improvementCycle,
  previousGuideLinks,
  selfAssessmentQuestions,
} from "../../data/evaluation";
import { protocolSections } from "../../data/sections";
import type { EvaluationCriterion } from "../../types/content";
import shared from "../shared.module.css";
import styles from "./EvaluationSection.module.css";

const meta = protocolSections.evaluacion;

const columns: DataColumn<EvaluationCriterion>[] = [
  { key: "criterion", header: "Criterio" },
  { key: "observable", header: "Qué se observa" },
  { key: "indicator", header: "Indicador de referencia" },
];

export function EvaluationSection() {
  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
    >
      <div className={shared.stack}>
        <Callout title="Evaluar para decidir el siguiente paso" tone="info">
          <p>
            Estas preguntas no generan una calificación ni guardan respuestas.
            Su función es orientar una pausa de reflexión al finalizar la semana
            y convertirla en un ajuste concreto.
          </p>
        </Callout>

        <div className={shared.twoCols}>
          <Card>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <HelpCircle size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="primary">Autoevaluación</Badge>
                <h3 className={shared.cardTitle}>Cinco preguntas de cierre</h3>
              </div>
            </div>
            <ol className={styles.questionList}>
              {selfAssessmentQuestions.map((item) => (
                <li key={item.id}>
                  <span className={styles.questionNumber} aria-hidden="true">
                    {item.number}
                  </span>
                  <div>
                    <h4>{item.question}</h4>
                    <p>{item.purpose}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <RefreshCcw size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Mejora continua</Badge>
                <h3 className={shared.cardTitle}>El ciclo vuelve a empezar</h3>
              </div>
            </div>
            <p className={shared.cardText}>
              La evaluación no es el final del proceso. La información obtenida
              alimenta una nueva planificación, con prioridades y estrategias
              ajustadas a lo que realmente ocurrió.
            </p>
            <div className={styles.cycleWrap}>
              <Cycle
                steps={improvementCycle}
                loopLabel="Cada mejora se convierte en el punto de partida del siguiente ciclo."
              />
            </div>
          </Card>
        </div>

        <div className={styles.tableBlock}>
          <div className={styles.sectionHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <Scale size={22} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="neutral">Trabajo futuro</Badge>
              <h3 className={shared.cardTitle}>Criterios de coevaluación</h3>
              <p className={shared.cardText}>
                Se aplicarían cuando exista una actividad colaborativa real. No
                se simulan compañeros, puntajes ni juicios sobre otras personas.
              </p>
            </div>
          </div>
          <DataTable
            caption="Criterios para una coevaluación futura"
            columns={columns}
            rows={coEvaluationCriteria}
          />
        </div>

        <div>
          <div className={styles.guideHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <BookOpen size={22} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="primary">Continuidad</Badge>
              <h3 className={shared.cardTitle}>
                Relación con la guía de la semana anterior
              </h3>
              <p className={shared.cardText}>
                Este protocolo no reemplaza la guía anterior ni se presenta como
                una nueva versión. Retoma sus conceptos y los aplica a la
                organización del tiempo y al seguimiento de metas.
              </p>
            </div>
          </div>
          <div className={styles.linkGrid}>
            {previousGuideLinks.map((link) => (
              <article key={link.id} className={styles.linkCard}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <h4>{link.title}</h4>
                <p>{link.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <Card className={styles.closingCard}>
          <div className={styles.closingTop}>
            <div className={shared.cardHead}>
              <span className={styles.closingIcon} aria-hidden="true">
                <Sparkles size={23} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Cierre metacognitivo</Badge>
                <h3 className={shared.cardTitle}>Organizarse también es aprender</h3>
              </div>
            </div>
          </div>
          <p className={styles.closingLead}>
            Planificar, ejecutar, evaluar y mejorar no son pasos aislados. Forman
            un ciclo que permite reconocer cómo se aprende, qué estrategias
            funcionan y qué necesita ajustarse para la siguiente semana.
          </p>
          <ul className={styles.closingList}>
            {closingIdeas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
        </Card>
      </div>
    </SectionContainer>
  );
}
