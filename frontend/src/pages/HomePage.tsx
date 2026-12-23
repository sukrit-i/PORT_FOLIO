import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Experience } from "../components/Experience";
import { FeaturedProjects } from "../components/FeaturedProjects";
import { Hero } from "../components/Hero";
import { Skills } from "../components/Skills";

export function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
