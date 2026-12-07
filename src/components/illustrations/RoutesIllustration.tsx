// Abstract delivery network: a highlighted shortest path across a small graph.
const nodes = [
  { id: "A", x: 40, y: 150 },
  { id: "B", x: 120, y: 70 },
  { id: "C", x: 150, y: 190 },
  { id: "D", x: 230, y: 110 },
  { id: "E", x: 300, y: 40 },
  { id: "F", x: 320, y: 180 },
  { id: "G", x: 390, y: 100 },
] as const;

const edges = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["C", "D"],
  ["B", "E"],
  ["D", "E"],
  ["D", "F"],
  ["C", "F"],
  ["E", "G"],
  ["F", "G"],
] as const;

const path = ["A", "C", "D", "F", "G"] as const;

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
const onPath = (a: string, b: string) =>
  path.some(
    (id, i) => i > 0 && ((path[i - 1] === a && id === b) || (path[i - 1] === b && id === a)),
  );

export function RoutesIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 430 230" className="h-full w-full">
      {edges.map(([a, b]) => (
        <line
          key={`${a}${b}`}
          x1={byId[a].x}
          y1={byId[a].y}
          x2={byId[b].x}
          y2={byId[b].y}
          strokeWidth={onPath(a, b) ? 1.5 : 1}
          strokeDasharray={onPath(a, b) ? undefined : "3 4"}
          className={onPath(a, b) ? "stroke-foreground" : "stroke-border-strong"}
        />
      ))}
      {nodes.map((n) => {
        const active = (path as readonly string[]).includes(n.id);
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r={active ? 6 : 4}
              strokeWidth={1}
              className={
                active ? "fill-foreground stroke-foreground" : "fill-surface stroke-border-strong"
              }
            />
            <text
              x={n.x + 10}
              y={n.y - 10}
              className={active ? "fill-foreground" : "fill-muted"}
              style={{ font: "10px var(--font-mono)" }}
            >
              {n.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
