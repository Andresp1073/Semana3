import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { AiSection } from "./sections/ai/AiSection";
import { CollaborationSection } from "./sections/collaboration/CollaborationSection";
import { CommunitySection } from "./sections/community/CommunitySection";
import { EvaluationSection } from "./sections/evaluation/EvaluationSection";
import { GoalsSection } from "./sections/goals/GoalsSection";
import { Hero } from "./sections/hero/Hero";
import { TimeSection } from "./sections/time/TimeSection";
import { ToolsSection } from "./sections/tools/ToolsSection";

function App() {
  return (
    <>
      <a href="#contenido" className="skipLink">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <TimeSection />
        <GoalsSection />
        <CollaborationSection />
        <CommunitySection />
        <ToolsSection />
        <AiSection />
        <EvaluationSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
