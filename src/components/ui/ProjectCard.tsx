import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ProjectIllustration } from "@/components/illustrations/ProjectIllustration";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

export type ProjectCardVariant = "feature" | "standard" | "wide" | "lab";

type ProjectCardProps = {
  project: Project;
  variant?: ProjectCardVariant;
  className?: string;
};

const visualByVariant: Record<ProjectCardVariant, string> = {
  feature: "min-h-[220px] flex-1 p-8",
  standard: "h-[140px] px-6 py-5",
  wide: "min-h-[160px] p-6 lg:order-2 lg:w-[40%] lg:border-b-0 lg:border-l",
  lab: "h-[220px] p-8",
};

/**
 * Whole-card link (stretched over the title link), illustration area and a factual body.
 * Detail pages arrive in Phase 4.
 */
export function ProjectCard({ project, variant = "standard", className }: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations("Projects");
  const href = `/${project.kind === "lab" ? "lab" : "projects"}/${project.slug}`;
  const isFeature = variant === "feature";

  return (
    <article
      className={cn(
        "group rounded-card border-border bg-surface shadow-surface relative flex flex-col overflow-hidden border",
        "ease-out-soft hover:border-border-strong transition-[border-color,transform] duration-200",
        "focus-within:border-border-strong motion-safe:hover:-translate-y-0.5",
        variant === "wide" && "lg:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "border-border bg-foreground/[0.015] relative flex items-center justify-center border-b",
          visualByVariant[variant],
        )}
      >
        <ProjectIllustration kind={project.illustration} />
        <span className="text-muted/80 absolute top-3 right-3 font-mono text-[10px] tracking-[0.14em] uppercase">
          {t("illustration")}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-col gap-3 p-6",
          isFeature && "gap-4 p-8",
          variant === "wide" && "lg:flex-1 lg:justify-center",
        )}
      >
        <div className="text-muted flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.12em] uppercase">
          {isFeature ? <span className="text-foreground">{t("featured")}</span> : null}
          <span>{project.category[locale]}</span>
          {project.status === "in-development" ? <span>· {t("inDevelopment")}</span> : null}
          {project.note ? <span>· {project.note[locale]}</span> : null}
        </div>

        <h3
          className={cn(
            "font-medium tracking-[-0.02em]",
            isFeature ? "text-[clamp(1.75rem,3vw,2.25rem)] leading-tight" : "text-xl",
          )}
        >
          <Link
            href={href}
            className="after:rounded-card focus-visible:after:outline-foreground outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-2"
          >
            {project.title}
          </Link>
        </h3>

        <p
          className={cn("text-muted text-pretty", isFeature ? "max-w-[46ch] text-base" : "text-sm")}
        >
          {project.summary[locale]}
        </p>

        {isFeature && project.highlight ? (
          <p className="text-foreground/80 font-mono text-xs">{project.highlight[locale]}</p>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <p className="text-muted font-mono text-xs">{project.stack.join(" · ")}</p>
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="text-muted group-hover:text-foreground size-4 shrink-0 transition-[color,transform] duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </article>
  );
}
