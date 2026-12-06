import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { skillGroups } from "../data/site";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad relative z-10">
      <div className="container-page">
        <SectionHeading id="skills-title" title="Technical skills" aside="Grouped by what they’re used for. No percentages, just the tools I work with." />
        <div>
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04}>
              <div className="grid gap-4 border-b border-line py-7 md:grid-cols-[240px_1fr]">
                <div>
                  <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                  <p className="mt-1 text-sm text-muted">{g.note}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="rounded-md border border-line bg-surface/60 px-3 py-1.5 text-sm transition-colors hover:border-accent/60">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
