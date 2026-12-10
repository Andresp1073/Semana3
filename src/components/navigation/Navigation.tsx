import type { NavItem, SectionId } from "../../types/navigation";
import { classNames } from "../../utils/classNames";
import styles from "./Navigation.module.css";

interface NavigationProps {
  items: readonly NavItem[];
  activeId: SectionId;
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}

export function Navigation({
  items,
  activeId,
  variant,
  onNavigate,
}: NavigationProps) {
  return (
    <nav
      aria-label={
        variant === "desktop" ? "Navegación principal" : "Navegación móvil"
      }
    >
      <ul
        className={classNames(
          styles.list,
          variant === "desktop" ? styles.desktop : styles.mobile,
        )}
      >
        {items.map((item) => {
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={classNames(styles.link, isActive && styles.active)}
                aria-current={isActive ? "location" : undefined}
                onClick={onNavigate}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
