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
    <header className={cn("flex flex-col gap-4", className)}>
      <p className="text-muted flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase">
        <span>{index}</span>
        <span aria-hidden="true" className="bg-border-strong h-px w-8" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className="max-w-[20ch] text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance"
      >
        {title}
      </h2>
      {description ? <p className="text-muted max-w-[60ch] text-pretty">{description}</p> : null}
    </header>
  );
}
