import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Shapes,
  Table2,
  Workflow,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Callout } from "../../components/ui/Callout";
import { Card } from "../../components/ui/Card";
import { CheckList } from "../../components/ui/CheckList";
import { SectionContainer } from "../../components/ui/SectionContainer";
import { protocolSections } from "../../data/sections";
import { toolItems, toolSafeguards } from "../../data/tools";
import shared from "../shared.module.css";
import styles from "./ToolsSection.module.css";

const meta = protocolSections.herramientas;

const toolIcons = [Table2, Shapes];

const workflow = [
  { id: "planear", label: "Planear", detail: "Google Sheets" },
  { id: "organizar", label: "Organizar ideas", detail: "Miro" },
];

export function ToolsSection() {
  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
    >
      <div className={shared.stack}>
        <Callout title="Herramientas del protocolo" tone="info">
          <p>
            Utilicé Google Sheets para organizar el plan y Miro para representar
            visualmente las ideas del proyecto.
          </p>
        </Callout>

        <div className={shared.twoCols}>
          {toolItems.map((tool, index) => {
            const Icon = toolIcons[index] ?? Shapes;

            return (
              <Card key={tool.id} className={styles.toolCard}>
                <div className={styles.toolTop}>
                  <span className={styles.toolIcon} aria-hidden="true">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <Badge tone="neutral">Herramienta</Badge>
                </div>
                <h3 className={styles.toolName}>{tool.name}</h3>
                <p className={styles.category}>{tool.category}</p>
                <div className={styles.toolField}>
                  <span>Uso</span>
                  <p>{tool.purpose}</p>
                </div>
                <div className={styles.toolField}>
                  <span>Valor</span>
                  <p>{tool.value}</p>
                </div>
                <a
                  className={styles.toolLink}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir ${tool.name} en una nueva pestaña`}
                >
                  {tool.id === "sheets"
                    ? "Abrir hoja de cálculo"
                    : "Abrir tablero"}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </Card>
            );
          })}
        </div>

        <Card className={styles.workflowCard}>
          <div className={shared.cardHead}>
            <span className={shared.iconWrap} aria-hidden="true">
              <Workflow size={22} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="primary">Flujo de apoyo</Badge>
              <h3 className={shared.cardTitle}>Dos herramientas utilizadas</h3>
              <p className={shared.cardText}>
                Google Sheets organizó el plan semanal y Miro permitió ordenar
                visualmente las ideas del proyecto.
              </p>
            </div>
          </div>
          <ol className={styles.workflow}>
            {workflow.map((step, index) => (
              <li key={step.id}>
                <span className={styles.workflowNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{step.label}</strong>
                <span>{step.detail}</span>
                {index < workflow.length - 1 ? (
                  <ArrowRight
                    size={17}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={styles.workflowArrow}
                  />
                ) : null}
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
              <Badge tone="warning">Cuidado</Badge>
              <h3 className={shared.cardTitle}>Uso responsable</h3>
            </div>
          </div>
          <CheckList items={toolSafeguards} compact />
        </Card>
      </div>
    </SectionContainer>
  );
}
