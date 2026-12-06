import { Binary, BrainCircuit, Braces, Network, Sparkles, Wrench } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { exploring } from "../data/site";
import type { ExploringItem } from "../types";

const icons: Record<ExploringItem["icon"], typeof Binary> = {
  dsa: Binary,
  system: Network,
  engineering: Wrench,
  react: Braces,
  ai: BrainCircuit,
  llm: Sparkles,
};

export function Exploring() {
  return (
    <section id="exploring" aria-labelledby="exploring-title" className="section-pad relative z-10">
      <div className="container-page">
        <SectionHeading id="exploring-title" title="Currently exploring" aside="What I’m studying and practising right now." />
        <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {exploring.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="bg-bg">
                <Reveal delay={i * 0.04} className="group h-full p-6 transition-colors hover:bg-surface">
                  <Icon size={22} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{item.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
