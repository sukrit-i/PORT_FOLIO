import { CaseStudies } from "../components/home/CaseStudies";
import { Experience } from "../components/home/Experience";
import { Hero } from "../components/home/Hero";
import { Skills } from "../components/home/Skills";

export function HomePage() {
  return (
    <>
      <Hero />
      <CaseStudies />
      <Experience />
      <Skills />
    </>
  );
}
