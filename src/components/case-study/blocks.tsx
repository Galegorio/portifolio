import type { ReactNode } from "react";

export function Prose({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <p
      className={
        strong
          ? "max-w-[65ch] text-lg leading-relaxed text-pretty"
          : "max-w-[65ch] text-lg leading-relaxed text-pretty text-muted"
      }
    >
      {children}
    </p>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-pretty">
          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-border-strong" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TitledList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl className="flex flex-col border-t border-border">
      {items.map((item) => (
        <div
          key={item.title}
          className="grid gap-2 border-b border-border py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
        >
          <dt className="font-medium">{item.title}</dt>
          <dd className="text-pretty text-muted">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Diagram({ label, children }: { label: string; children: string }) {
  return (
    // Focusable so keyboard users can scroll the diagram on narrow screens.
    <figure
      tabIndex={0}
      role="region"
      aria-label={label}
      className="overflow-x-auto rounded-card border border-border bg-surface p-6 shadow-surface"
    >
      <pre
        role="img"
        aria-label={label}
        className="font-mono text-xs leading-relaxed text-foreground/85"
      >
        {children}
      </pre>
    </figure>
  );
}

export function Metrics({
  items,
  note,
}: {
  items: { value: string; label: string }[];
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <dl className="grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-2 bg-background p-5">
            <dd className="order-first text-3xl font-medium tracking-[-0.03em]">{item.value}</dd>
            <dt className="text-sm text-pretty text-muted">{item.label}</dt>
          </div>
        ))}
      </dl>
      {note ? <p className="font-mono text-xs text-muted">{note}</p> : null}
    </div>
  );
}
