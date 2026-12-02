import { About, Experience } from "./Background";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Projects } from "./Projects";
import { ResearchSection } from "./research/ResearchSection";

export function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <ResearchSection />
      <About />
      <Contact />
    </>
  );
}
