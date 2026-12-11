import {
  Bot,
  FileCheck2,
  Info,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Callout } from "../../components/ui/Callout";
import { Card } from "../../components/ui/Card";
import { DataTable, type DataColumn } from "../../components/ui/DataTable";
import { SectionContainer } from "../../components/ui/SectionContainer";
import {
  aiContributions,
  aiDeclaration,
  aiPrinciples,
  aiTools,
  aiValidationSteps,
} from "../../data/ai";
import { protocolSections } from "../../data/sections";
import type { AiContribution } from "../../types/content";
import shared from "../shared.module.css";
import styles from "./AiSection.module.css";

const meta = protocolSections.ia;

const columns: DataColumn<AiContribution>[] = [
  { key: "tool", header: "Herramienta" },
  { key: "contribution", header: "Aporte solicitado" },
  { key: "humanReview", header: "Validación y decisión humana" },
];

export function AiSection() {
  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
      tone="muted"
    >
      <div className={shared.stack}>
        <Callout tone="idea" title="La herramienta propone; la persona decide">
          <p>
            La inteligencia artificial puede acelerar la exploración y la
            producción de borradores, pero no garantiza la verdad de un dato, la
            pertinencia de una cita ni la calidad académica de una decisión. Por
            eso cada aporte se contrasta, se reescribe y se prueba.
          </p>
        </Callout>

        <div className={shared.twoCols}>
          {aiTools.map((tool, index) => {
            const Icon = index === 0 ? Sparkles : Bot;

            return (
              <Card key={tool.id} className={styles.toolCard}>
                <div className={styles.toolTop}>
                  <span className={styles.toolIcon} aria-hidden="true">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <Badge tone={index === 0 ? "primary" : "success"}>
                    {index === 0 ? "Apoyo cognitivo" : "Apoyo de desarrollo"}
                  </Badge>
                </div>
                <h3 className={styles.toolName}>{tool.name}</h3>
                <p className={shared.cardText}>{tool.role}</p>
                <div className={styles.modelBox}>
                  <span>Modelo</span>
                  <p>{tool.model}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className={styles.tableBlock}>
          <div className={styles.sectionHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <ScanSearch size={22} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className={shared.cardTitle}>Aportes y validación humana</h3>
              <p className={shared.cardText}>
                La tabla distingue lo que propuso la herramienta de lo que fue
                revisado, corregido o descartado. No se presentan resultados
                académicos generados automáticamente.
              </p>
            </div>
          </div>
          <DataTable
            caption="Trazabilidad del uso de inteligencia artificial"
            columns={columns}
            rows={aiContributions}
          />
        </div>

        <div className={shared.twoCols}>
          <Card>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <UserCheck size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="primary">Protocolo personal</Badge>
                <h3 className={shared.cardTitle}>Cinco pasos de validación</h3>
              </div>
            </div>
            <ol className={styles.validationList}>
              {aiValidationSteps.map((step) => (
                <li key={step.id}>
                  <span className={shared.number} aria-hidden="true">
                    {String(aiValidationSteps.indexOf(step) + 1).padStart(2, "0")}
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
                <ShieldCheck size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="warning">Límites</Badge>
                <h3 className={shared.cardTitle}>Principios de uso responsable</h3>
              </div>
            </div>
            <ul className={styles.principleList}>
              {aiPrinciples.map((principle) => (
                <li key={principle.id}>
                  <h4>{principle.title}</h4>
                  <p>{principle.detail}</p>
                </li>
              ))}
            </ul>
            <p className={shared.note}>
              <Info size={15} aria-hidden="true" />
              La IA no sustituye la lectura, la verificación de fuentes, el
              juicio académico ni la responsabilidad sobre el producto final.
            </p>
          </Card>
        </div>

        <Card className={styles.declarationCard}>
          <div className={shared.cardHead}>
            <span className={styles.declarationIcon} aria-hidden="true">
              <FileCheck2 size={23} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="success">Declaración de transparencia</Badge>
              <h3 className={shared.cardTitle}>Uso declarado y responsabilidad</h3>
            </div>
          </div>
          <blockquote className={shared.quote}>{aiDeclaration}</blockquote>
          <p className={styles.declarationNote}>
            La declaración debe actualizarse si cambian las herramientas, los
            modelos o el alcance del apoyo recibido.
          </p>
        </Card>
      </div>
    </SectionContainer>
  );
}
