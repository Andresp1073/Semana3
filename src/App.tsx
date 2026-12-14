import { useEffect, type ComponentType, type MouseEvent } from "react";
import { StorageNotice } from "./components/feedback/StorageNotice";
import { BackToStart } from "./components/layout/BackToStart";
import { Footer } from "./components/layout/Footer";
import { GeniallyBadge } from "./components/layout/GeniallyBadge";
import { useHashNavigation } from "./hooks/useHashNavigation";
import { AiSection } from "./sections/ai/AiSection";
import { CollaborationSection } from "./sections/collaboration/CollaborationSection";
import { CommunitySection } from "./sections/community/CommunitySection";
import { EvaluationSection } from "./sections/evaluation/EvaluationSection";
import { GoalsSection } from "./sections/goals/GoalsSection";
import { Hero } from "./sections/hero/Hero";
import { TimeSection } from "./sections/time/TimeSection";
import { ToolsSection } from "./sections/tools/ToolsSection";
import { ProtocolDataProvider } from "./state/ProtocolDataProvider";
import type { SectionId } from "./types/navigation";

const sectionViews: Record<SectionId, ComponentType> = {
  inicio: Hero,
  tiempo: TimeSection,
  metas: GoalsSection,
  colaboracion: CollaborationSection,
  comunidad: CommunitySection,
  herramientas: ToolsSection,
  ia: AiSection,
  evaluacion: EvaluationSection,
};

function App() {
  const activeId = useHashNavigation();
  const ActiveSection = sectionViews[activeId];
  const isOverview = activeId === "inicio";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [activeId]);

  const handleSkipLink = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("contenido")?.focus();
  };

  return (
    <ProtocolDataProvider>
      <a href="#contenido" className="skipLink" onClick={handleSkipLink}>
        Saltar al contenido
      </a>
      <main id="contenido" tabIndex={-1}>
        {!isOverview && <StorageNotice />}
        <ActiveSection />
      </main>
      {!isOverview && <Footer />}
      {!isOverview && <BackToStart />}
      <GeniallyBadge />
    </ProtocolDataProvider>
  );
}

export default App;
