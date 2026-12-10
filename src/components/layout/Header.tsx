import { useEffect, useRef, useState } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { navItems } from "../../data/site";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { useHashNavigation } from "../../hooks/useHashNavigation";
import { useScrolled } from "../../hooks/useScrolled";
import { classNames } from "../../utils/classNames";
import { Navigation } from "../navigation/Navigation";
import styles from "./Header.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeId = useHashNavigation();
  const scrolled = useScrolled();

  useBodyScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const closeOnNavigation = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeOnNavigation);
    return () => window.removeEventListener("hashchange", closeOnNavigation);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1120px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleViewportChange);
    return () =>
      desktopQuery.removeEventListener("change", handleViewportChange);
  }, []);

  return (
    <header className={classNames(styles.header, scrolled && styles.scrolled)}>
      <div className={classNames("container", styles.inner)}>
        <a
          href="#inicio"
          className={styles.brand}
          aria-label="Ir a la portada del protocolo"
        >
          <span className={styles.brandIcon} aria-hidden="true">
            <GraduationCap size={22} strokeWidth={1.9} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandTitle}>Protocolo de aprendizaje</span>
            <span className={styles.brandSubtitle}>
              FISH I · Universidad del Cauca
            </span>
          </span>
        </a>

        <div className={styles.desktopNav}>
          <Navigation items={navItems} activeId={activeId} variant="desktop" />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          aria-label={
            menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen ? (
        <div id="menu-movil" className={styles.mobilePanel}>
          <Navigation
            items={navItems}
            activeId={activeId}
            variant="mobile"
            onNavigate={() => setMenuOpen(false)}
          />
        </div>
      ) : null}
    </header>
  );
}
