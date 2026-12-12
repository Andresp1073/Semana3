import {
  CalendarDays,
  Coffee,
  Focus,
  Info,
  ListChecks,
  Timer,
} from "lucide-react";
import { WeeklyPlanner } from "../../components/tracking/WeeklyPlanner";
import { Badge } from "../../components/ui/Badge";
import { Callout } from "../../components/ui/Callout";
import { Card } from "../../components/ui/Card";
import { CheckList } from "../../components/ui/CheckList";
import { DataTable, type DataColumn } from "../../components/ui/DataTable";
import { SectionContainer } from "../../components/ui/SectionContainer";
import { protocolSections } from "../../data/sections";
import {
  pomodoroSteps,
  timeAdjustments,
  timePrinciples,
  weeklyPlan,
} from "../../data/time";
import type { WeekBlock } from "../../types/content";
import shared from "../shared.module.css";
import styles from "./TimeSection.module.css";

const meta = protocolSections.tiempo;

const columns: DataColumn<WeekBlock>[] = [
  { key: "day", header: "Día" },
  { key: "duration", header: "Duración" },
  { key: "activity", header: "Actividad" },
  { key: "technique", header: "Técnica" },
  { key: "expected", header: "Resultado esperado" },
];

const applicationSteps = [
  "Elegir una sola tarea y escribir el resultado que se espera del bloque.",
  "Programar el temporizador en 25 minutos y retirar las distracciones visibles.",
  "Registrar las interrupciones en una nota breve para no perder el hilo.",
  "Hacer una pausa de 5 minutos y decidir si se continúa con otro ciclo.",
];

export function TimeSection() {
  const totalMinutes = 45 + 50 + 50 + 50 + 45;

  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
    >
      <div className={shared.stack}>
        <div className={shared.twoCols}>
          <Callout title="Un plan que se adapta, no una regla rígida" tone="warning">
            <p>
              La tabla presenta una propuesta personal de organización. No es un
              registro de actividades realizadas ni una promesa de cumplimiento
              perfecto. Su valor está en hacer visible el tiempo disponible y en
              permitir ajustes razonables.
            </p>
          </Callout>
          <Card tone="accent" className={styles.summaryCard}>
            <Badge tone="primary">Vista rápida</Badge>
            <p className={styles.summaryValue}>
              {totalMinutes} min
              <span> de trabajo focalizado</span>
            </p>
            <p className={shared.cardText}>
              Cinco bloques de 45 a 50 minutos, uno por día de lunes a viernes.
              Los descansos del Pomodoro se suman aparte y no reducen el tiempo
              efectivo de estudio.
            </p>
            <div className={styles.summaryFacts}>
              <span>
                <CalendarDays size={15} aria-hidden="true" />5 sesiones
              </span>
              <span>
                <Timer size={15} aria-hidden="true" />Pomodoro 25/5
              </span>
            </div>
          </Card>
        </div>

        <div className={shared.twoCols}>
          <Card className={styles.pomodoroCard}>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <Timer size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Técnica principal</Badge>
                <h3 className={shared.cardTitle}>Pomodoro 25/5</h3>
              </div>
            </div>
            <p className={shared.cardText}>
              La técnica divide el trabajo en intervalos cortos y previsibles.
              Es útil cuando la tarea produce resistencia, porque reduce la
              decisión a un solo paso: comenzar y sostener 25 minutos.
            </p>
            <ol className={styles.pomodoroList}>
              {pomodoroSteps.map((step, index) => (
                <li key={step.id}>
                  <span className={styles.stepNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <strong>{step.title}.</strong> {step.detail}
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.cycleNote}>
              <Coffee size={16} aria-hidden="true" />
              Después de cuatro ciclos, el descanso puede ser más largo. El
              objetivo es recuperar atención, no abandonar la sesión.
            </p>
          </Card>

          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <Focus size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="neutral">Criterio de organización</Badge>
                <h3 className={shared.cardTitle}>Tres reglas para priorizar</h3>
              </div>
            </div>
            <ul className={styles.principleList}>
              {timePrinciples.map((principle) => (
                <li key={principle.id}>
                  <h4>{principle.title}</h4>
                  <p>{principle.detail}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className={styles.planBlock}>
          <div className={styles.planHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <CalendarDays size={22} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className={shared.cardTitle}>Plan semanal propuesto</h3>
              <p className={shared.cardText}>
                Cada día tiene un propósito distinto. La secuencia alterna
                planificación, estudio, práctica, avance del proyecto y revisión
                para no concentrar todo en una sola entrega.
              </p>
            </div>
          </div>
          <DataTable caption="Propuesta de plan semanal" columns={columns} rows={weeklyPlan} />
          <p className={shared.note}>
            <Info size={15} aria-hidden="true" />
            Las duraciones son una referencia. Si un día no alcanza, se traslada
            el bloque o se reduce el alcance de la tarea, no se elimina la
            revisión semanal.
          </p>
        </div>

        <WeeklyPlanner />

        <div className={shared.twoCols}>
          <Card>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <ListChecks size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="primary">Aplicación</Badge>
                <h3 className={shared.cardTitle}>Cómo usar un bloque</h3>
              </div>
            </div>
            <CheckList items={applicationSteps} />
          </Card>
          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <Info size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="warning">Ajustes</Badge>
                <h3 className={shared.cardTitle}>Cuando el plan no se cumple</h3>
              </div>
            </div>
            <CheckList items={timeAdjustments} compact />
          </Card>
        </div>
      </div>
    </SectionContainer>
  );
}
