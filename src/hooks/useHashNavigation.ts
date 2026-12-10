import { useEffect, useState } from "react";
import { SECTION_IDS, type SectionId } from "../types/navigation";

function isSectionId(value: string): value is SectionId {
  return (SECTION_IDS as readonly string[]).includes(value);
}

function readActiveSection(): SectionId {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return isSectionId(hash) ? hash : "inicio";
}

export function useHashNavigation(): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(readActiveSection);

  useEffect(() => {
    const handleHashChange = () => setActiveId(readActiveSection());

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return activeId;
}
