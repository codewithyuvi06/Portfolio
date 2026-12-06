import { ProjectCard } from "../components/ProjectCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { projects } from "../data/site";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad relative z-10">
      <div className="container-page">
        <SectionHeading id="projects-title" title="Featured projects" aside="Full-stack and AI applications I’ve been building." />
        <div className="space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <ProjectCard project={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
