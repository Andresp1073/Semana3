import {
  BriefcaseBusiness,
  Bot,
  CalendarClock,
  ChevronRight,
  Construction,
  Layers,
  MessagesSquare,
  RefreshCcw,
  Target,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card } from "../components/ui/Card";
import { ProgressIndicator } from "../components/ui/ProgressIndicator";
import { SectionContainer } from "../components/ui/SectionContainer";
import type { ProtocolSection } from "../types/content";
import styles from "./PlaceholderSection.module.css";

const sectionIcons: Record<string, LucideIcon> = {
  tiempo: CalendarClock,
  metas: Target,
  colaboracion: UsersRound,
  comunidad: MessagesSquare,
  herramientas: BriefcaseBusiness,
  ia: Bot,
  evaluacion: RefreshCcw,
};

interface PlaceholderSectionProps {
  section: ProtocolSection;
}

export function PlaceholderSection({ section }: PlaceholderSectionProps) {
  const Icon = sectionIcons[section.id] ?? Layers;
  const tone = section.number % 2 === 0 ? "muted" : "default";

  return (
    <SectionContainer
      id={section.id}
      number={section.number}
      title={section.title}
      description={section.summary}
      tone={tone}
    >
      <div className={styles.layout}>
        <Card className={styles.focusCard}>
          <div className={styles.topRow}>
            <span className={styles.iconWrap} aria-hidden="true">
              <Icon size={24} strokeWidth={1.8} />
            </span>
            <span className={styles.badge}>Contenido provisional</span>
          </div>
          <h3 className={styles.cardTitle}>Enfoque de la sección</h3>
          <p className={styles.focusText}>{section.focus}</p>
          {section.progress ? (
            <div className={styles.progress}>
              <ProgressIndicator
                value={section.progress.value}
                max={section.progress.max}
                label={section.progress.label}
                hint={section.progress.hint}
              />
            </div>
          ) : null}
        </Card>

        <Card tone="muted">
          <h3 className={styles.cardTitle}>Qué incluirá</h3>
          <ul className={styles.items}>
            {section.plannedItems.map((item) => (
              <li key={item}>
                <ChevronRight size={16} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={styles.note}>
            <Construction size={15} aria-hidden="true" />
            <span>
              El contenido completo y sus interacciones se incorporarán en fases
              posteriores.
            </span>
          </p>
        </Card>
      </div>
    </SectionContainer>
  );
}
