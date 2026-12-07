// Abstract vote count: unlabeled proportions, no real data.
const rows = [
  { label: "01", value: 0.82 },
  { label: "02", value: 0.56 },
  { label: "03", value: 0.34 },
  { label: "∅", value: 0.12 },
  { label: "×", value: 0.07 },
];

export function BallotIllustration() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col gap-2.5">
      {rows.map((row, i) => (
        <div key={row.label} className="flex items-center gap-3">
          <span className="text-muted w-5 font-mono text-[11px]">{row.label}</span>
          <span className="bg-foreground/[0.06] h-1.5 flex-1 overflow-hidden rounded-full">
            <span
              className={i === 0 ? "bg-foreground block h-full" : "bg-foreground/35 block h-full"}
              style={{ width: `${row.value * 100}%` }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}
