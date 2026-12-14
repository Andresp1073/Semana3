import {
  Bot,
  ClipboardCheck,
  Clock3,
  Handshake,
  Target,
  UsersRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { navItems } from "../../data/site";
import { protocolSections } from "../../data/sections";
import type { SectionId } from "../../types/navigation";
import styles from "./InteractiveRouteMap.module.css";

type ContentRouteId = Exclude<SectionId, "inicio">;
type ContentNavItem = (typeof navItems)[number] & { id: ContentRouteId };

const contentNavItems = navItems.filter(
  (item): item is ContentNavItem => item.id !== "inicio",
);

const routeIcons: Record<ContentRouteId, LucideIcon> = {
  tiempo: Clock3,
  metas: Target,
  colaboracion: Handshake,
  comunidad: UsersRound,
  herramientas: Wrench,
  ia: Bot,
  evaluacion: ClipboardCheck,
};

const routeDescriptions: Record<ContentRouteId, string> = {
  tiempo: "cinco sesiones de estudio de lunes a viernes",
  metas: "meta SMART, indicadores y evidencias",
  colaboracion: "acciones individuales realizadas y revisión con la rúbrica",
  comunidad: "prácticas para aprender con otras personas",
  herramientas: "recursos digitales para organizar el trabajo",
  ia: "uso declarado, validación y responsabilidad",
  evaluacion: "autoevaluación y mejora continua",
};

export function InteractiveRouteMap() {
  return (
    <section
      className={styles.overview}
      aria-labelledby="interactive-route-map-title"
    >
      <header className={styles.intro}>
        <p className={styles.eyebrow}>Recorrido interactivo</p>
        <h1 id="interactive-route-map-title">
          Diseño de un Protocolo Colaborativo de Gestión del Tiempo y Metas
        </h1>
        <p>
          Sigue el orden del 01 al 07 o selecciona un tema para ir directamente
          a su contenido.
        </p>
      </header>

      <nav className={styles.map} aria-label="Secciones del plan FISH I">
        <div className={styles.center} aria-hidden="true">
          <span>FISH I</span>
          <strong>Plan de aprendizaje</strong>
          <small>5 sesiones · 2 semanas</small>
        </div>
        {contentNavItems.map(({ id, label }) => {
          const Icon = routeIcons[id];
          const step = String(protocolSections[id].number).padStart(2, "0");

          return (
            <a
              key={id}
              className={`${styles.node} ${styles[id]}`}
              href={`#${id}`}
              aria-label={`Paso ${step}: ${label}. ${routeDescriptions[id]}`}
            >
              <span className={styles.step} aria-hidden="true">
                {step}
              </span>
              <span className={styles.nodeContent}>
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </span>
            </a>
          );
        })}
      </nav>
    </section>
  );
}
