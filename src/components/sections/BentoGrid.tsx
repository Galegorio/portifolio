import { ProjectCard, type ProjectCardVariant } from "@/components/ui/ProjectCard";
import type { Project } from "@/types/content";

// Layout per project: desktop 12 columns, tablet 6, mobile 1 (see docs/DESIGN.md §7.4).
const layout: Record<string, { variant: ProjectCardVariant; className: string }> = {
  "taskmind-logistics": {
    variant: "feature",
    className: "md:col-span-6 lg:col-span-7 lg:row-span-2",
  },
  "taskmind-api": { variant: "standard", className: "md:col-span-3 lg:col-span-5" },
  "sistema-eleitoral": { variant: "standard", className: "md:col-span-3 lg:col-span-5" },
  nutria: { variant: "wide", className: "md:col-span-6 lg:col-span-12" },
};

export function BentoGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
      {projects.map((project) => {
        const config = layout[project.slug] ?? {
          variant: "standard",
          className: "md:col-span-3 lg:col-span-4",
        };
        return (
          <ProjectCard
            key={project.slug}
            project={project}
            variant={config.variant}
            className={config.className}
          />
        );
      })}
    </div>
  );
}
