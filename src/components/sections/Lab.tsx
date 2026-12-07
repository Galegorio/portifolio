import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SpotlightGroup } from "@/components/effects/SpotlightGroup";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labProjects } from "@/data/projects";
import { Link } from "@/i18n/navigation";

export function Lab() {
  const t = useTranslations("Lab");

  return (
    <section id="lab" aria-labelledby="lab-title" className="border-t border-border py-24 md:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="lab-title"
          index="04"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="flex flex-col gap-5 lg:col-span-4">
            <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-balance">
              {t("p1")}
            </p>
            <p className="text-muted">{t("p2")}</p>
            <p className="text-muted">{t("p3")}</p>
            <p className="font-mono text-sm text-foreground/80">{t("p4")}</p>
            <Link
              href="/lab"
              className="group mt-2 inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              {t("viewAll")}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <SpotlightGroup className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {labProjects.map((project, i) => (
              <div
                key={project.slug}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <ProjectCard project={project} variant="lab" className="h-full" />
              </div>
            ))}
          </SpotlightGroup>
        </div>
      </Container>
    </section>
  );
}
