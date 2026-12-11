import {
  ClipboardList,
  Handshake,
  Info,
  MessageSquare,
  UserCheck,
  UsersRound,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Card } from "../../components/ui/Card";
import { SectionContainer } from "../../components/ui/SectionContainer";
import {
  collaborationStatement,
  groupProtocol,
  personalCommitments,
} from "../../data/collaboration";
import { protocolSections } from "../../data/sections";
import shared from "../shared.module.css";
import styles from "./CollaborationSection.module.css";

const meta = protocolSections.colaboracion;

const possibleContributions = [
  "Organizar acuerdos, fechas y próximos pasos.",
  "Investigar fuentes y compartir hallazgos con criterio.",
  "Revisar la claridad y coherencia de un entregable.",
  "Documentar decisiones para que el equipo no repita trabajo.",
];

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
              <Badge tone="primary">Declaración de alcance</Badge>
              <h3 className={shared.cardTitle}>Un proyecto individual, una mirada colaborativa</h3>
            </div>
          </div>
          <blockquote className={shared.quote}>
            {collaborationStatement}
          </blockquote>
          <p className={shared.note}>
            <Info size={15} aria-hidden="true" />
            Esta sección describe compromisos y un protocolo para trabajos
            futuros. No afirma que exista un equipo, que se hayan realizado
            reuniones o que haya aportes de otras personas.
          </p>
        </Card>

        <div className={shared.twoCols}>
          <Card>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <UserCheck size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Compromisos</Badge>
                <h3 className={shared.cardTitle}>Cómo asumo mi parte</h3>
              </div>
            </div>
            <ul className={styles.commitmentList}>
              {personalCommitments.map((commitment) => (
                <li key={commitment.id}>
                  <h4>{commitment.title}</h4>
                  <p>{commitment.detail}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <MessageSquare size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="neutral">Aportes posibles</Badge>
                <h3 className={shared.cardTitle}>Lo que puedo poner en común</h3>
              </div>
            </div>
            <ul className={styles.contributionList}>
              {possibleContributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
            <p className={styles.contributionNote}>
              Los aportes se ajustarán al objetivo del equipo y a las
              responsabilidades acordadas. No se presentan como evidencias de un
              trabajo ya realizado.
            </p>
          </Card>
        </div>

        <div className={styles.protocolBlock}>
          <div className={styles.protocolHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <UsersRound size={22} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="primary">Trabajo futuro</Badge>
              <h3 className={shared.cardTitle}>Protocolo de seis pasos para un equipo</h3>
              <p className={shared.cardText}>
                La secuencia busca que la colaboración no dependa de la buena
                voluntad, sino de acuerdos visibles y verificables.
              </p>
            </div>
          </div>
          <ol className={styles.stepGrid}>
            {groupProtocol.map((step) => (
              <li key={step.id} className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <span className={shared.number} aria-hidden="true">
                    {step.number}
                  </span>
                  <ClipboardList size={18} aria-hidden="true" />
                </div>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
                <span className={styles.output}>
                  <strong>Resultado:</strong> {step.output}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionContainer>
  );
}
