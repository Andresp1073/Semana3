import {
  Bot,
  FileCheck2,
  ScanSearch,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { DataTable, type DataColumn } from "../../components/ui/DataTable";
import { SectionContainer } from "../../components/ui/SectionContainer";
import {
  aiContributions,
  aiDeclaration,
  aiTools,
} from "../../data/ai";
import { protocolSections } from "../../data/sections";
import type { AiContribution } from "../../types/content";
import shared from "../shared.module.css";
import styles from "./AiSection.module.css";

const meta = protocolSections.ia;

const columns: DataColumn<AiContribution>[] = [
  { key: "tool", header: "Herramienta" },
  { key: "contribution", header: "Uso declarado" },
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
        <div className={shared.twoCols}>
          {aiTools.map((tool) => {
            const Icon = Bot;

            return (
              <Card key={tool.id} className={styles.toolCard}>
                <div className={styles.toolTop}>
                  <span className={styles.toolIcon} aria-hidden="true">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <Badge tone="primary">Uso declarado</Badge>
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
                La tabla resume el apoyo recibido y las revisiones realizadas
                durante esta actividad.
              </p>
            </div>
          </div>
          <DataTable
            caption="Trazabilidad del uso de inteligencia artificial"
            columns={columns}
            rows={aiContributions}
          />
        </div>

        <Card className={styles.declarationCard}>
          <div className={shared.cardHead}>
            <span className={styles.declarationIcon} aria-hidden="true">
              <FileCheck2 size={23} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="success">Declaración de uso</Badge>
              <h3 className={shared.cardTitle}>Herramientas utilizadas</h3>
            </div>
          </div>
          <blockquote className={shared.quote}>{aiDeclaration}</blockquote>
        </Card>
      </div>
    </SectionContainer>
  );
}
