import { motion } from "framer-motion";

interface Node {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
}

const nodes: Node[] = [
  { id: "ui", label: "React UI", sub: "TypeScript", x: 30, y: 40 },
  { id: "api", label: "API", sub: "Node · Express", x: 200, y: 150 },
  { id: "db", label: "Database", sub: "MongoDB · SQL", x: 30, y: 270 },
  { id: "ml", label: "Model", sub: "Python · ML", x: 200, y: 320 },
];

const W = 130;
const H = 52;

const edges: [string, string][] = [
  ["ui", "api"],
  ["api", "db"],
  ["api", "ml"],
];

const byId = (id: string) => nodes.find((n) => n.id === id)!;

function path([a, b]: [string, string]): string {
  const from = byId(a);
  const to = byId(b);
  const x1 = from.x + W / 2;
  const y1 = from.y + H;
  const x2 = to.x + W / 2;
  const y2 = to.y;
  const my = (y1 + y2) / 2;
  return `M${x1} ${y1} C${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`;
}

/** A small system diagram: the stack I work across, drawn as a living architecture. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm" aria-hidden="true">
      <div className="absolute inset-0 -z-10 rounded-card border border-line bg-surface/60 [background-image:linear-gradient(rgb(var(--line)/0.5)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--line)/0.5)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
      <svg viewBox="0 0 360 400" className="w-full">
        {edges.map((e, i) => (
          <g key={e.join("-")}>
            <motion.path
              d={path(e)}
              fill="none"
              className="stroke-line"
              strokeWidth={1.5}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.25 }}
            />
            <path d={path(e)} fill="none" className="flow stroke-accent" strokeWidth={1.5} opacity={0.8} />
          </g>
        ))}
        {nodes.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
          >
            <rect x={n.x} y={n.y} width={W} height={H} rx={8} className="fill-surface stroke-line" strokeWidth={1} />
            <circle cx={n.x + 14} cy={n.y + 16} r={3} className="fill-accent" />
            <text x={n.x + 26} y={n.y + 20} className="fill-ink font-display" fontSize={13} fontWeight={600}>
              {n.label}
            </text>
            <text x={n.x + 14} y={n.y + 39} className="fill-muted font-mono" fontSize={10}>
              {n.sub}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
