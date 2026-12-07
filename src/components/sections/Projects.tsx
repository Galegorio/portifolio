import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { BentoGrid } from "./BentoGrid";

export function Projects() {
  const t = useTranslations("Projects");

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-border py-24 md:py-32"
    >
      <Container className="flex flex-col gap-14">
        <SectionHeading
          id="projects-title"
          index="03"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />
        <BentoGrid projects={featuredProjects} />
        <Link
          href="/projects"
          className="group inline-flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          {t("viewAll")}
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </Link>
      </Container>
    </section>
  );
}
