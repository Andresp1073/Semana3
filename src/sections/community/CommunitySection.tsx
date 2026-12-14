import {
  HeartHandshake,
  MessageCircle,
  MessagesSquare,
  Share2,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Callout } from "../../components/ui/Callout";
import { Card } from "../../components/ui/Card";
import { CheckList } from "../../components/ui/CheckList";
import { Cycle } from "../../components/ui/Cycle";
import { SectionContainer } from "../../components/ui/SectionContainer";
import {
  communityCommitments,
  communityCycle,
  communityPractices,
} from "../../data/community";
import { protocolSections } from "../../data/sections";
import shared from "../shared.module.css";
import styles from "./CommunitySection.module.css";

const meta = protocolSections.comunidad;

const commitmentIcons = [
  Share2,
  MessageCircle,
  MessagesSquare,
  HeartHandshake,
  UsersRound,
  TrendingUp,
];

export function CommunitySection() {
  return (
    <SectionContainer
      id={meta.id}
      number={meta.number}
      title={meta.title}
      description={meta.summary}
      tone="muted"
    >
      <div className={shared.stack}>
        <Callout tone="idea" title="Aprender también es circular conocimiento">
          <p>
            Aunque esta entrega es individual, una comunidad de aprendizaje
            puede formarse alrededor de un objetivo compartido. Para ello, se
            puede acordar un canal y una frecuencia de intercambio, y cerrar
            cada semana con una pregunta, un recurso o un avance que reciba
            retroalimentación. La comunidad se sostiene cuando cada persona
            aporta y también devuelve el apoyo recibido.
          </p>
        </Callout>

        <div className={styles.cycleBlock}>
          <div className={styles.cycleHeading}>
            <span className={shared.iconWrap} aria-hidden="true">
              <Share2 size={22} strokeWidth={1.8} />
            </span>
            <div>
              <Badge tone="primary">Ciclo comunitario</Badge>
              <h3 className={shared.cardTitle}>
                Compartir, interactuar, retroalimentar y mejorar
              </h3>
              <p className={shared.cardText}>
                El ciclo no termina en la retroalimentación. La mejora se vuelve
                a compartir para que el aprendizaje circule.
              </p>
            </div>
          </div>
          <Cycle
            steps={communityCycle}
            loopLabel="Al mejorar, el ciclo vuelve a comenzar con un aporte más claro."
          />
        </div>

        <div>
          <div className={styles.gridHeading}>
            <h3 className={shared.cardTitle}>Compromisos de participación</h3>
            <p className={shared.cardText}>
              Seis conductas observables para participar sin invadir el trabajo
              de otras personas.
            </p>
          </div>
          <div className={shared.threeCols}>
            {communityCommitments.map((commitment, index) => {
              const Icon = commitmentIcons[index] ?? UsersRound;

              return (
                <Card key={commitment.id} className={styles.commitmentCard}>
                  <span className={styles.commitmentIcon} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h4>{commitment.title}</h4>
                  <p>{commitment.detail}</p>
                </Card>
              );
            })}
          </div>
        </div>

        <div className={shared.twoCols}>
          <Card tone="muted">
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <HeartHandshake size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="success">Buenas prácticas</Badge>
                <h3 className={shared.cardTitle}>Cómo cuidar el intercambio</h3>
              </div>
            </div>
            <CheckList items={communityPractices} />
          </Card>
          <Card className={styles.balanceCard}>
            <div className={shared.cardHead}>
              <span className={shared.iconWrap} aria-hidden="true">
                <MessagesSquare size={22} strokeWidth={1.8} />
              </span>
              <div>
                <Badge tone="neutral">Equilibrio</Badge>
                <h3 className={shared.cardTitle}>Dar y recibir</h3>
              </div>
            </div>
            <p className={shared.cardText}>
              La comunidad se fortalece cuando cada persona reconoce qué puede
              aportar y qué necesita aprender. Pedir ayuda no reduce la
              autonomía: permite identificar el apoyo adecuado y continuar el
              proceso con más criterio.
            </p>
            <p className={shared.note}>
              <TrendingUp size={15} aria-hidden="true" />
              La participación se valora por su utilidad para el aprendizaje, no
              por la cantidad de mensajes.
            </p>
          </Card>
        </div>
      </div>
    </SectionContainer>
  );
}
