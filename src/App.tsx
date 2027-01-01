import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useWebGLSupport } from "./hooks/useWebGLSupport";
import { useLenisGsap } from "./hooks/useLenisGsap";
import { useActiveSection } from "./hooks/useActiveSection";
import { Navbar } from "./components/Navbar";
import { CommandPalette } from "./components/CommandPalette";
import { ChapterRail } from "./components/ChapterRail";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { Experience } from "./sections/Experience";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  const reducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();
  const { scrollToSection } = useLenisGsap(reducedMotion);
  const { activeSection, scrollProgress, chapterProgress } = useActiveSection();
  const [paletteOpen, setPaletteOpen] = useState(false);

  const scrollProgressRef = useRef(0);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", onKeyDown, { capture: true });
    return () =>
      document.removeEventListener("keydown", onKeyDown, { capture: true });
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      window.setTimeout(() => scrollToSection(id), 80);
    }
    // Run only once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onNavigate={scrollToSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main" tabIndex={-1}>
        <Hero
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
          webglSupported={webglSupported}
          onNavigate={scrollToSection}
        />

        <ChapterRail
          chapterProgress={chapterProgress}
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        <About reducedMotion={reducedMotion} onNavigate={scrollToSection} />
        <Projects reducedMotion={reducedMotion} />
        <Skills reducedMotion={reducedMotion} onNavigate={scrollToSection} />
        <Experience
          reducedMotion={reducedMotion}
          onNavigate={scrollToSection}
        />
        <Certifications reducedMotion={reducedMotion} />
        <Contact />
      </main>

      <Footer onNavigate={scrollToSection} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={scrollToSection}
      />
    </>
  );
}
