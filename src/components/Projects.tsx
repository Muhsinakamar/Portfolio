import Section, { Reveal } from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" sub="Four builds across web, embedded and AI.">
      <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))]">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1}><ProjectCard project={p} /></Reveal>
        ))}
      </div>
    </Section>
  );
}
