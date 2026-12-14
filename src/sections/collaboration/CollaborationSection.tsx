import {
  CheckCircle2,
  Handshake,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { SectionContainer } from "../../components/ui/SectionContainer";
import { collaborationStatement, individualCommitments } from "../../data/collaboration";
import { protocolSections } from "../../data/sections";
import shared from "../shared.module.css";
import styles from "./CollaborationSection.module.css";

const meta = protocolSections.colaboracion;

export function CollaborationSection() {
  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
    >
      <div className={shared.stack}>
        <Card className={styles.statementCard}>
          <div className={shared.cardHead}>
            <span className={styles.statementIcon} aria-hidden="true">
              <Handshake size={24} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="primary">Trabajo individual</Badge>
              <h3 className={shared.cardTitle}>
                Aprendizaje colaborativo como competencia
              </h3>
            </div>
          </div>
          <blockquote className={shared.quote}>
            {collaborationStatement}
          </blockquote>
        </Card>

        <Card>
          <div className={shared.cardHead}>
            <span className={shared.iconWrap} aria-hidden="true">
              <CheckCircle2 size={22} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="success">Acciones realizadas</Badge>
              <h3 className={shared.cardTitle}>Evidencias del trabajo individual</h3>
            </div>
          </div>
          <ul className={styles.commitmentList}>
            {individualCommitments.map((commitment) => (
              <li key={commitment.id}>
                <h4>{commitment.title}</h4>
                <p>{commitment.detail}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </SectionContainer>
  );
}
