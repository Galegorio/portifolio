import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";

type PageHeaderProps = {
  back: { href: string; label: string };
  eyebrow: ReactNode;
  title: string;
  lead: string;
  meta?: { label: string; value: ReactNode }[];
  repository?: { url: string; label: string };
  repositoryCta?: string;
};

export function PageHeader({
  back,
  eyebrow,
  title,
  lead,
  meta,
  repository,
  repositoryCta,
}: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden pt-nav">
      <div aria-hidden="true" className="ambient-glow absolute inset-0 -z-10 opacity-70" />
      <Container className="flex flex-col gap-8 pt-16 pb-14 md:pt-24">
        <Link
          href={back.href}
          className="group inline-flex w-fit items-center gap-2 font-mono text-xs tracking-[0.14em] text-muted uppercase transition-colors hover:text-foreground"
        >
          <ArrowLeft
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-3.5 transition-transform motion-safe:group-hover:-translate-x-0.5"
          />
          {back.label}
        </Link>

        <div className="flex flex-col gap-5">
          <p className="flex flex-wrap gap-x-3 font-mono text-xs tracking-[0.14em] text-muted uppercase">
            {eyebrow}
          </p>
          <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] leading-[1] font-medium tracking-[-0.04em]">
            {title}
          </h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-pretty text-muted md:text-xl">
            {lead}
          </p>
        </div>

        {meta || repository ? (
          <div className="flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-end md:justify-between">
            {meta ? (
              <dl className="flex flex-wrap gap-x-10 gap-y-4">
                {meta.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                      {item.label}
                    </dt>
                    <dd className="text-sm">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {repository && repositoryCta ? (
              <a
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({ variant: "secondary", className: "group w-fit" })}
              >
                {repositoryCta}
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </a>
            ) : null}
          </div>
        ) : null}
      </Container>
    </header>
  );
}
