
import type { PreviewKind } from "../types";

/** Small illustrative UI mocks for each project. They are drawings, not screenshots. */
function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-md border border-line bg-bg shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="h-2 w-2 rounded-full bg-line" />
        <span className="ml-3 font-mono text-[10px] text-muted">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

const bar = (w: string, strong = false) => (
  <span className={`block h-1.5 rounded-full ${strong ? "bg-ink/70" : "bg-line"}`} style={{ width: w }} />
);

function ApiForge() {
  const endpoints = [
    { method: "GET", path: "/api/users", status: "200" },
    { method: "POST", path: "/api/auth", status: "201" },
    { method: "GET", path: "/api/projects", status: "200" },
  ];

  return (
    <Frame title="apiforge / dashboard">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="font-display text-sm font-semibold">API Overview</p>
          <p className="mt-0.5 text-[9px] text-muted">Monitor your API infrastructure</p>
        </div>
        <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[9px] font-medium text-accent">
          Gateway online
        </span>
      </div>

      {/* Analytics cards */}
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[
          { label: "Requests", value: "24.8K" },
          { label: "Success rate", value: "99.9%" },
          { label: "Latency", value: "42ms" },
        ].map((item) => (
          <div key={item.label} className="rounded border border-line bg-surface p-2">
            <p className="text-[9px] text-muted">{item.label}</p>
            <p className="mt-1 font-display text-sm font-semibold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Request activity */}
      <div className="mb-3 rounded border border-line bg-surface p-2.5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[10px] font-semibold">Request activity</p>
          <span className="text-[9px] text-muted">Last 24 hours</span>
        </div>

        <div className="flex h-12 items-end gap-1">
          {[35, 55, 42, 75, 48, 85, 62, 95, 60, 78, 50, 88, 68, 100, 72, 90].map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-sm ${i === 13 ? "bg-accent" : "bg-line"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* API endpoints */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[10px] font-semibold">Recent requests</p>
          <span className="text-[9px] text-muted">View all</span>
        </div>

        <div className="space-y-2">
          {endpoints.map((endpoint) => (
            <div
              key={endpoint.path}
              className="flex items-center justify-between gap-2 rounded border border-line bg-surface px-2 py-1.5"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-accent">
                  {endpoint.method}
                </span>
                <span className="truncate font-mono text-[9px]">{endpoint.path}</span>
              </div>
              <span className="text-[9px] text-muted">{endpoint.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* API key status */}
      <div className="mt-3 flex items-center justify-between rounded border border-line bg-raised/60 p-2">
        <div>
          <p className="text-[9px] font-semibold">API Key</p>
          <p className="mt-0.5 font-mono text-[9px] text-muted">af_live_••••••••••••</p>
        </div>
        <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[9px] text-accent">
          Active
        </span>
      </div>
    </Frame>
  );
}

function Devflow() {
  const cols = [
    { name: "Backlog", cards: 2 },
    { name: "In progress", cards: 3 },
    { name: "Done", cards: 1 },
  ];

  return (
    <Frame title="devflow / board">
      <div className="grid grid-cols-3 gap-2.5">
        {cols.map((c, ci) => (
          <div key={c.name} className="rounded-md bg-raised/60 p-2">
            <p className="mb-2 text-[10px] font-medium text-muted">{c.name}</p>
            <div className="space-y-1.5">
              {Array.from({ length: c.cards }).map((_, i) => (
                <div key={i} className="space-y-1.5 rounded border border-line bg-surface p-2">
                  {bar(i % 2 ? "80%" : "60%", true)}
                  {bar("45%")}
                  <div className="flex items-center justify-between pt-0.5">
                    <span className={`h-1.5 w-5 rounded-full ${ci === 1 && i === 0 ? "bg-accent" : "bg-line"}`} />
                    <span className="h-3 w-3 rounded-full bg-muted/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Inkdown() {
  return (
    <Frame title="inkdown / editor">
      <div className="grid grid-cols-[68px_1fr] gap-3">
        <div className="space-y-3 border-r border-line pr-3">
          <div className="font-display text-xs font-semibold">INKDOWN</div>
          <div className="space-y-2">
            {["Dashboard", "My posts", "Drafts", "Settings"].map((item, i) => (
              <div
                key={item}
                className={`rounded px-1.5 py-1 text-[9px] ${
                  i === 1 ? "bg-accent/15 text-accent" : "text-muted"
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-display text-xs font-semibold">New article</p>
            <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[9px] text-accent">
              Draft
            </span>
          </div>

          <div className="mb-2 flex items-center justify-between rounded border border-line bg-raised/60 px-2 py-1.5">
            <div className="flex gap-2 font-mono text-[9px] text-muted">
              <span className="font-bold">B</span>
              <span className="italic">I</span>
              <span>H1</span>
              <span>{"</>"}</span>
              <span>≡</span>
            </div>
            <span className="text-[9px] text-muted">Markdown</span>
          </div>

          <div className="space-y-2 rounded border border-line bg-surface p-3">
            <p className="font-display text-sm font-semibold">
              Getting Started with Markdown
            </p>
            <div className="space-y-1.5">
              {bar("85%", true)}
              {bar("95%")}
              {bar("70%")}
            </div>

            <div className="pt-1">
              <p className="mb-1 font-mono text-[9px] text-accent">
                {"## Introduction"}
              </p>
              <div className="space-y-1.5">
                {bar("90%")}
                {bar("78%")}
                {bar("65%")}
              </div>
            </div>

            <div className="rounded border border-line bg-raised/60 p-2">
              <p className="mb-1 text-[9px] font-semibold">Preview</p>
              <p className="font-display text-[11px] font-semibold">
                Getting Started with Markdown
              </p>
              <div className="mt-1.5 space-y-1">
                {bar("90%")}
                {bar("75%")}
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-[9px] text-muted">Last saved just now</span>
            <span className="rounded bg-accent px-2.5 py-1 text-[9px] font-medium text-accent-ink">
              Publish
            </span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function ProjectPreview({ kind }: { kind: PreviewKind }) {
  return (
    <div aria-hidden="true">
      {kind === "apiforge" && <ApiForge />}
      {kind === "devflow" && <Devflow />}
      {kind === "inkdown" && <Inkdown />}
    </div>
  );
}
