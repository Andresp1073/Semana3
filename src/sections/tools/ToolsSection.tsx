import {
  ArrowRight,
  Code2,
  ExternalLink,
  Info,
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
import {
  toolItems,
  toolSafeguards,
  toolSelectionCriteria,
} from "../../data/tools";
import shared from "../shared.module.css";
import styles from "./ToolsSection.module.css";

const meta = protocolSections.herramientas;

const toolIcons = [Table2, Shapes, Code2];

const workflow = [
  { id: "planear", label: "Planear", detail: "Google Sheets" },
  { id: "organizar", label: "Organizar ideas", detail: "Miro" },
  { id: "construir", label: "Construir y verificar", detail: "VS Code" },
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
        <Callout title="Herramientas previstas, no evidencias de uso" tone="warning">
          <p>
            Las fichas explican para qué sirve cada herramienta y qué valor
            aporta al protocolo. No se afirma que todas se hayan utilizado ni se
            presentan capturas, enlaces compartidos o archivos como pruebas de
            un trabajo ya realizado.
          </p>
        </Callout>

        <div className={shared.threeCols}>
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
                  Abrir sitio oficial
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
              <h3 className={shared.cardTitle}>Tres momentos, tres herramientas</h3>
              <p className={shared.cardText}>
                El flujo es una propuesta de uso complementario. Ninguna
                herramienta reemplaza el criterio, la organización ni la
                revisión del contenido.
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

        <div className={shared.twoCols}>
          <Card>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <Info size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Selección</Badge>
                <h3 className={shared.cardTitle}>Criterios para elegir</h3>
              </div>
            </div>
            <CheckList items={toolSelectionCriteria} />
          </Card>
          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <ShieldCheck size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="warning">Cuidado</Badge>
                <h3 className={shared.cardTitle}>Seguridad y honestidad</h3>
              </div>
            </div>
            <CheckList items={toolSafeguards} compact />
          </Card>
        </div>
      </div>
    </SectionContainer>
  );
}
