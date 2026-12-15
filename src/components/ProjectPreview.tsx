
import type { PreviewKind } from "../types";

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-bg shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-2 font-mono text-[10px] text-muted">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function bar(height: number) {
  return (
    <div
      className="flex-1 rounded-t-sm bg-accent/70"
      style={{ height: `${height}%` }}
    />
  );
}

function Gptpress() {
  return (
    <Frame title="gptpress / document-studio">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-display text-sm font-semibold">GPTpress</p>
          <p className="mt-0.5 text-[10px] text-muted">
            Conversation to publication
          </p>
        </div>
        <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-1 text-[9px] font-medium text-accent">
          PDF Studio
        </span>
      </div>

      <div className="mt-4 rounded-md border border-line bg-surface/70 p-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-accent/10 text-[10px] text-accent">
            ↗
          </span>
          <p className="text-xs font-medium">Import conversation</p>
        </div>

        <div className="mt-3 rounded border border-line bg-bg px-3 py-2">
          <p className="truncate font-mono text-[9px] text-muted">
            https://chatgpt.com/share/...
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[10px] text-muted">
            Shared conversation URL
          </span>
          <span className="rounded bg-ink px-2.5 py-1 text-[9px] text-bg">
            Import
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[1fr_0.8fr] gap-3">
        <div className="rounded-md border border-line p-3">
          <p className="text-[10px] font-semibold">Document structure</p>
          <div className="mt-3 space-y-2">
            <div className="h-2 w-4/5 rounded bg-accent/60" />
            <div className="h-1.5 w-full rounded bg-line" />
            <div className="h-1.5 w-5/6 rounded bg-line" />
            <div className="h-1.5 w-3/4 rounded bg-line" />
            <div className="mt-3 h-2 w-2/3 rounded bg-accent/40" />
            <div className="h-1.5 w-full rounded bg-line" />
            <div className="h-1.5 w-4/5 rounded bg-line" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-md border border-line bg-surface/70 p-3 text-center">
          <div className="flex h-12 w-10 items-center justify-center rounded border border-accent/40 bg-accent/10">
            <span className="font-mono text-xs font-semibold text-accent">
              PDF
            </span>
          </div>
          <p className="mt-2 text-[10px] font-semibold">Export ready</p>
          <p className="mt-1 text-[9px] text-muted">PDF document</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <div>
          <p className="text-[10px] font-medium">Publication output</p>
          <p className="mt-0.5 text-[9px] text-muted">
            Structured · Readable · Shareable
          </p>
        </div>
        <span className="rounded bg-accent/10 px-2.5 py-1.5 text-[9px] font-medium text-accent">
          Download PDF
        </span>
      </div>
    </Frame>
  );
}

function Devflow() {
  return (
    <Frame title="devflow / dashboard">
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-semibold">Good morning, Yuvi</p>
        <span className="rounded-full bg-accent/10 px-2 py-1 text-[10px] text-accent">
          Workspace
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["Projects", "12"],
          ["Tasks", "48"],
          ["Completed", "36"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-md border border-line p-2.5">
            <p className="text-[10px] text-muted">{label}</p>
            <p className="mt-1 font-display text-xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-md border border-line p-3">
        <p className="text-xs font-medium">Weekly activity</p>
        <div className="mt-3 flex h-16 items-end gap-2">
          {[42, 65, 48, 85, 58, 72, 95].map((h, i) => (
            <div key={i} className="flex h-full flex-1 items-end">
              {bar(h)}
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[9px] text-muted">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
      </div>
      <div className="mt-3 space-y-2">
        {["Authentication module", "Dashboard redesign"].map((task, i) => (
          <div key={task} className="flex items-center gap-2 text-[10px]">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="flex-1">{task}</span>
            <span className="text-muted">{i === 0 ? "Done" : "In progress"}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Inkdown() {
  return (
    <Frame title="inkdown / editor">
      <div className="flex items-center justify-between">
        <p className="font-display text-sm font-semibold">New article</p>
        <span className="rounded bg-accent/10 px-2 py-1 text-[10px] text-accent">
          Published
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 overflow-hidden rounded-md border border-line">
        <div className="border-r border-line p-3">
          <p className="text-[10px] text-muted">MARKDOWN</p>
          <div className="mt-3 space-y-2 font-mono text-[10px]">
            <p className="text-accent"># Building with React</p>
            <p className="text-muted">## Introduction</p>
            <p className="leading-relaxed">A practical guide to modern web development.</p>
            <p className="text-accent">**Key concepts**</p>
            <p className="text-muted">- Components</p>
            <p className="text-muted">- State management</p>
          </div>
        </div>
        <div className="bg-surface/60 p-3">
          <p className="text-[10px] text-muted">LIVE PREVIEW</p>
          <h4 className="mt-3 font-display text-xs font-semibold">
            Building with React
          </h4>
          <p className="mt-2 text-[10px] leading-relaxed text-muted">
            A practical guide to modern web development.
          </p>
          <p className="mt-3 text-[10px] font-semibold">Key concepts</p>
          <ul className="mt-2 space-y-1 text-[10px] text-muted">
            <li>• Components</li>
            <li>• State management</li>
          </ul>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] text-muted">
        <span>Markdown editor</span>
        <span>Live preview enabled</span>
      </div>
    </Frame>
  );
}

export function ProjectPreview({ kind }: { kind: PreviewKind }) {
  return (
    <div aria-hidden="true">
      {kind === "gptpress" && <Gptpress />}
      {kind === "devflow" && <Devflow />}
      {kind === "inkdown" && <Inkdown />}
    </div>
  );
}
