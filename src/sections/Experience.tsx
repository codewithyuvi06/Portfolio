import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { education, journey } from "../data/site";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad relative z-10">
      <div className="container-page">
        <SectionHeading id="experience-title" title="Journey" aside="How I got here, in order. No job titles I haven’t held." />
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <ol className="relative border-l border-line pl-8">
            {journey.map((s, i) => (
              <li key={s.title} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" />
                <Reveal delay={i * 0.04}>
                  {s.period && <p className="font-mono text-xs text-muted">{s.period}</p>}
                  <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-1.5 max-w-md text-muted">{s.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <div className="rounded-card border border-line bg-surface/60 p-6">
              <h3 className="text-sm font-medium text-muted">Education</h3>
              <p className="mt-4 font-display text-2xl font-semibold leading-tight">{education.institution}</p>
              <p className="mt-2">{education.degree}</p>
              {education.period && <p className="mt-1 font-mono text-xs text-muted">{education.period}</p>}
              <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-sm text-muted">
                {education.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
