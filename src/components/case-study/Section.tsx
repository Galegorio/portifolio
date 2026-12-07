import type { ReactNode } from "react";

type SectionProps = { id: string; index: number; title: string; children: ReactNode };

/** One numbered section of a case study. */
export function Section({ id, index, title, children }: SectionProps) {
  return (
    <section
      id={id}
      data-reveal
      aria-labelledby={`${id}-title`}
      className="flex scroll-mt-28 flex-col gap-6"
    >
      <h2
        id={`${id}-title`}
        className="flex items-baseline gap-4 text-2xl font-medium tracking-[-0.02em]"
      >
        <span className="font-mono text-xs font-normal text-muted">
          {String(index).padStart(2, "0")}
        </span>
        {title}
      </h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}
