import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { SpotlightGroup } from "@/components/effects/SpotlightGroup";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates, pageOpenGraph } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "ProjectsPage" });
  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/projects"),
    openGraph: pageOpenGraph(
      locale,
      "/projects",
      `${t("title")} — ${siteConfig.name}`,
      t("metaDescription"),
    ),
  };
}

export default function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("ProjectsPage");

  return (
    <div className="relative isolate pt-nav">
      <div
        aria-hidden="true"
        className="ambient-glow absolute inset-x-0 top-0 -z-10 h-[480px] opacity-70"
      />
      <Container className="flex flex-col gap-14 py-20 md:py-28">
        <SectionHeading
          as="h1"
          index="03"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />
        <SpotlightGroup className="grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <div
              key={project.slug}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}
            >
              <ProjectCard project={project} headingLevel="h2" className="h-full" />
            </div>
          ))}
        </SpotlightGroup>
      </Container>
    </div>
  );
}
