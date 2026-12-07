import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labProjects } from "@/data/projects";

export function Lab() {
  const t = useTranslations("Lab");

  return (
    <section id="lab" aria-labelledby="lab-title" className="border-border border-t py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="lab-title"
          index="04"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-balance">
              {t("p1")}
            </p>
            <p className="text-muted">{t("p2")}</p>
            <p className="text-muted">{t("p3")}</p>
            <p className="text-foreground/80 font-mono text-sm">{t("p4")}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {labProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="lab" />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
