import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { protocolSections } from "./data/sections";
import { Hero } from "./sections/hero/Hero";
import { PlaceholderSection } from "./sections/PlaceholderSection";

function App() {
  return (
    <>
      <a href="#contenido" className="skipLink">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        {protocolSections.map((section) => (
          <PlaceholderSection key={section.id} section={section} />
        ))}
      </main>
      <Footer />
    </>
  );
}

export default App;
