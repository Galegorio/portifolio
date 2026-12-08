import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { SpotlightGroup } from "@/components/effects/SpotlightGroup";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates, pageOpenGraph } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/lab">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "LabPage" });
  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: localizedAlternates(locale, "/lab"),
    openGraph: pageOpenGraph(
      locale,
      "/lab",
      `${t("title")} — ${siteConfig.name}`,
      t("metaDescription"),
    ),
  };
}

export default function LabPage({ params }: PageProps<"/[locale]/lab">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations("LabPage");
  const lab = useTranslations("Lab");

  return (
    <div className="relative isolate pt-nav">
      <div
        aria-hidden="true"
        className="ambient-glow absolute inset-x-0 top-0 -z-10 h-[480px] opacity-70"
      />
      <Container className="flex flex-col gap-14 py-20 md:py-28">
        <SectionHeading
          as="h1"
          index="04"
          label={t("label")}
          title={t("title")}
          description={t("description")}
        />
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="flex flex-col gap-5 lg:col-span-4">
            <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-balance">
              {lab("p1")}
            </p>
            <p className="text-muted">{lab("p2")}</p>
            <p className="text-muted">{lab("p3")}</p>
            <p className="font-mono text-sm text-foreground/80">{lab("p4")}</p>
          </div>
          <SpotlightGroup className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {labProjects.map((project, i) => (
              <div
                key={project.slug}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <ProjectCard project={project} variant="lab" headingLevel="h2" className="h-full" />
              </div>
            ))}
          </SpotlightGroup>
        </div>
      </Container>
    </div>
  );
}
