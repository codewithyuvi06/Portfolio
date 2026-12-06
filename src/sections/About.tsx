import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const paragraphs = [
  "I’m a Computer Science and Engineering student at Narula Institute of Technology, drawn to the point where good engineering meets something people actually use.",
  "My work so far spans full-stack web applications and early machine learning projects. I enjoy taking an idea from a rough sketch to a working system: the interface, the API, the data, and the model behind it.",
  "I learn by building, then reading, then rebuilding better. Problem solving and steady, continuous learning are what I want to be known for.",
];

const interests = ["Software engineering", "Full-stack development", "AI and machine learning", "Practical, meaningful applications"];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative z-10">
      <div className="container-page">
        <SectionHeading id="about-title" title="About" aside="A student engineer who prefers building to describing." />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "font-display text-2xl leading-snug tracking-tight sm:text-3xl" : "max-w-xl leading-relaxed text-muted"}>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <h3 className="border-b border-line pb-3 text-sm font-medium text-muted">What draws me in</h3>
            <ul>
              {interests.map((t) => (
                <li key={t} className="border-b border-line py-4 font-display text-lg">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
