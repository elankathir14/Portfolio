import { Lab } from "./sections/Lab";
import { useLayoutEffect } from "react";
import { Hero } from "./sections/Hero";
import { Stats } from "./sections/Stats";
import { About } from "./sections/About";
import { Skills } from "./sections/Skills";
import { Projects } from "./sections/Projects";
import { Education } from "./sections/Education";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Header } from "./components/Header";
import "./App.css";
import "./sections/profile.css";
export default function App() {
  // A cold load may resolve the URL fragment before React mounts its target.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Lab />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
