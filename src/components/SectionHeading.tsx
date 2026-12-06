import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  title: string;
  aside?: ReactNode;
}

/** Editorial heading: large title on the left, short descriptor aligned to its baseline on the right. */
export function SectionHeading({ id, title, aside }: SectionHeadingProps) {
  return (
    <div className="mb-14 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <h2 id={id} className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {aside && <p className="max-w-xs text-sm leading-relaxed text-muted sm:text-right">{aside}</p>}
    </div>
  );
}
