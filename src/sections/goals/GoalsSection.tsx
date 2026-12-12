import {
  Activity,
  CalendarCheck,
  CheckCircle2,
  ListChecks,
  SearchCheck,
  Target,
  Wrench,
} from "lucide-react";
import { StudySessions } from "../../components/tracking/StudySessions";
import { Badge } from "../../components/ui/Badge";
import { Callout } from "../../components/ui/Callout";
import { Card } from "../../components/ui/Card";
import { DataTable, type DataColumn } from "../../components/ui/DataTable";
import { SectionContainer } from "../../components/ui/SectionContainer";
import {
  goalActivities,
  goalAdjustments,
  goalReviewSteps,
  smartCriteria,
  smartGoal,
} from "../../data/goals";
import { protocolSections } from "../../data/sections";
import type { GoalActivity } from "../../types/content";
import shared from "../shared.module.css";
import styles from "./GoalsSection.module.css";

const meta = protocolSections.metas;

const columns: DataColumn<GoalActivity>[] = [
  { key: "activity", header: "Actividad" },
  { key: "frequency", header: "Frecuencia" },
  { key: "indicator", header: "Indicador de cumplimiento" },
  { key: "evidence", header: "Evidencia prevista" },
];

export function GoalsSection() {
  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
      tone="muted"
    >
      <div className={shared.stack}>
        <Card className={styles.goalCard}>
          <div className={styles.goalTop}>
            <div className={shared.cardHead}>
              <span className={styles.goalIcon} aria-hidden="true">
                <Target size={24} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Meta SMART</Badge>
                <h3 className={styles.goalTitle}>Propósito a dos semanas</h3>
              </div>
            </div>
            <div className={shared.pillRow}>
              <Badge tone="neutral">2 semanas</Badge>
              <Badge tone="neutral">5 sesiones semanales</Badge>
            </div>
          </div>
          <blockquote className={shared.quote}>{smartGoal}</blockquote>
          <p className={styles.goalNote}>
            <CheckCircle2 size={16} aria-hidden="true" />
            La meta integra tiempo, actividades del proyecto y evaluación
            semanal. No se presenta como cumplida: se define para poder
            verificarla y ajustarla.
          </p>
        </Card>

        <div className={styles.criteriaSection}>
          <div className={styles.sectionHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <SearchCheck size={22} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className={shared.cardTitle}>Lectura de los cinco criterios</h3>
              <p className={shared.cardText}>
                Cada letra obliga a responder una pregunta distinta. Si una
                respuesta queda ambigua, la meta necesita precisión.
              </p>
            </div>
          </div>
          <div className={styles.smartGrid}>
            {smartCriteria.map((criterion) => (
              <article key={criterion.letter} className={styles.smartCard}>
                <span className={styles.smartLetter} aria-hidden="true">
                  {criterion.letter}
                </span>
                <h4>{criterion.name}</h4>
                <p className={styles.smartQuestion}>{criterion.question}</p>
                <p className={styles.smartApplication}>
                  {criterion.application}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.tableBlock}>
          <div className={styles.sectionHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <ListChecks size={22} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className={shared.cardTitle}>Actividades, indicadores y evidencias</h3>
              <p className={shared.cardText}>
                Un indicador describe qué se observará. La evidencia es el
                rastro concreto que permitirá comprobarlo.
              </p>
            </div>
          </div>
          <DataTable
            caption="Actividades de la meta SMART"
            columns={columns}
            rows={goalActivities}
          />
          <Callout tone="info" title="Sobre las evidencias">
            <p>
              Los ejemplos de evidencia indican qué se conservará durante el
              seguimiento. En el registro interactivo solo aparecen las sesiones
              que tú agregues; no se declaran avances precargados.
            </p>
          </Callout>
        </div>

        <StudySessions />

        <div className={shared.twoCols}>
          <Card>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <CalendarCheck size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="primary">Seguimiento</Badge>
                <h3 className={shared.cardTitle}>Cuándo y cómo revisar</h3>
              </div>
            </div>
            <ol className={styles.reviewList}>
              {goalReviewSteps.map((step) => (
                <li key={step.id}>
                  <span className={shared.number} aria-hidden="true">
                    {String(goalReviewSteps.indexOf(step) + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <Wrench size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="warning">Mejora</Badge>
                <h3 className={shared.cardTitle}>Dificultad y respuesta</h3>
              </div>
            </div>
            <ul className={styles.adjustmentList}>
              {goalAdjustments.map((adjustment) => (
                <li key={adjustment.id}>
                  <Activity size={17} aria-hidden="true" />
                  <div>
                    <h4>{adjustment.difficulty}</h4>
                    <p>{adjustment.action}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </SectionContainer>
  );
}
