import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";
import { BentoGrid } from "./BentoGrid";

export function Projects() {
  const t = useTranslations("Projects");

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-border border-t py-24 md:py-32"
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
      </Container>
    </section>
  );
}
