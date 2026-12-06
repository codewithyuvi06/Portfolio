import { ExternalLink, Github } from "lucide-react";
import type { Project } from "../types";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const { name, category, description, stack, features, repoUrl, demoUrl, preview } = project;
  return (
    <article className="group grid gap-8 rounded-card border border-line bg-surface/60 p-5 transition-colors duration-300 hover:border-muted/50 sm:p-8 lg:grid-cols-2 lg:gap-12">
      <div className={`flex items-center ${flip ? "lg:order-2" : ""}`}>
        <div className="w-full transition-transform duration-500 group-hover:-translate-y-1">
          <ProjectPreview kind={preview} />
          <p className="mt-3 text-center text-xs text-muted">Illustrative preview</p>
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-sm text-accent">{category}</p>
        <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">{name}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted">{description}</p>

        <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
          {features.map((f) => (
            <li key={f} className="flex gap-3">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {f}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${name} technology stack`}>
          {stack.map((s) => (
            <li key={s} className="rounded border border-line px-2 py-1 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
          {repoUrl ? (
            <a href={repoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 font-medium transition-colors hover:bg-raised">
              <Github size={16} /> Source code
            </a>
          ) : null}
          {demoUrl ? (
            <a href={demoUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-md bg-ink px-3.5 py-2 font-medium text-bg transition-colors hover:bg-ink/85">
              <ExternalLink size={16} /> Open
            </a>
          ) : null}
          {!repoUrl && !demoUrl && <span className="text-xs text-muted">Under Development</span>}
        </div>
      </div>
    </article>

  );
}
