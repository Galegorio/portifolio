import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Two-digit section index, e.g. "01". */
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  /** id for the h2, so the section can reference it with aria-labelledby. */
  id?: string;
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header data-reveal className={cn("flex flex-col gap-4", className)}>
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-border-strong" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className="max-w-[20ch] text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance"
      >
        {title}
      </h2>
      {description ? <p className="max-w-[60ch] text-pretty text-muted">{description}</p> : null}
    </header>
  );
}
