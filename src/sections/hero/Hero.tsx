import { InteractiveRouteMap } from "./InteractiveRouteMap";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-label="Mapa radial FISH I">
      <InteractiveRouteMap />
    </section>
  );
}
