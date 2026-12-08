import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/case-study/PageHeader";
import { Section } from "@/components/case-study/Section";
import { TableOfContents } from "@/components/case-study/TableOfContents";
import { BulletList, Diagram, Metrics, Prose, TitledList } from "@/components/case-study/blocks";
import { Container } from "@/components/ui/Container";
import { caseStudies } from "@/data/case-studies";
import { featuredProjects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { localizedAlternates, pageOpenGraph } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import type { ProjectStatus } from "@/types/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

function findProject(slug: string) {
  const project = featuredProjects.find((p) => p.slug === slug);
  const study = caseStudies[slug];
  return project && study ? { project, study } : null;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = findProject(slug);
  if (!found) return {};
  const l = locale as Locale;
  return {
    title: found.project.title,
    description: found.project.summary[l],
    alternates: localizedAlternates(l, `/projects/${slug}`),
    openGraph: pageOpenGraph(
      l,
      `/projects/${slug}`,
      `${found.project.title} — ${siteConfig.name}`,
      found.project.summary[l],
    ),
  };
}

const statusKey: Record<ProjectStatus, "statusActive" | "statusInDevelopment" | "statusCompleted"> =
  {
    active: "statusActive",
    "in-development": "statusInDevelopment",
    completed: "statusCompleted",
  };

export default async function ProjectPage({ params }: PageProps<"/[locale]/projects/[slug]">) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const found = findProject(slug);
  if (!found) notFound();
  const { project, study } = found;
  const t = await getTranslations({ locale, namespace: "CaseStudy" });

  // Sections are listed once and drive both the table of contents and the body.
  const sections: { id: string; title: string; content: ReactNode }[] = [];
  const add = (id: string, title: string, content: ReactNode) =>
    sections.push({ id, title, content });

  add("overview", t("overview"), <Prose strong>{study.overview[locale]}</Prose>);
  if (study.role) add("role", t("role"), <Prose>{study.role[locale]}</Prose>);
  if (study.problem) add("problem", t("problem"), <Prose>{study.problem[locale]}</Prose>);
  if (study.solution) add("solution", t("solution"), <Prose>{study.solution[locale]}</Prose>);
  if (study.architecture)
    add(
      "architecture",
      t("architecture"),
      <>
        <Prose>{study.architecture.text[locale]}</Prose>
        <Diagram label={t("architectureDiagram")}>{study.architecture.diagram[locale]}</Diagram>
      </>,
    );
  if (study.features) add("features", t("features"), <BulletList items={study.features[locale]} />);
  if (study.decisions)
    add(
      "decisions",
      t("decisions"),
      <TitledList
        items={study.decisions.map((d) => ({ title: d.title[locale], body: d.body[locale] }))}
      />,
    );
  if (study.challenges)
    add(
      "challenges",
      t("challenges"),
      <TitledList
        items={study.challenges.map((d) => ({ title: d.title[locale], body: d.body[locale] }))}
      />,
    );
  if (study.testing || study.metrics)
    add(
      "testing",
      t("testing"),
      <>
        {study.testing ? <Prose>{study.testing[locale]}</Prose> : null}
        {study.metrics ? (
          <Metrics
            items={study.metrics.map((m) => ({
              value: typeof m.value === "string" ? m.value : m.value[locale],
              label: m.label[locale],
            }))}
            note={study.metricsNote?.[locale]}
          />
        ) : null}
      </>,
    );
  if (study.limitations)
    add("limitations", t("limitations"), <BulletList items={study.limitations[locale]} />);
  if (study.roadmap) add("roadmap", t("roadmap"), <BulletList items={study.roadmap[locale]} />);

  const index = featuredProjects.findIndex((p) => p.slug === slug);
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article>
      <PageHeader
        back={{ href: "/projects", label: t("back") }}
        eyebrow={
          <>
            <span>{project.category[locale]}</span>
            {project.note ? <span>· {project.note[locale]}</span> : null}
          </>
        }
        title={project.title}
        lead={project.summary[locale]}
        meta={[
          { label: t("status"), value: t(statusKey[project.status]) },
          {
            label: t("stack"),
            value: <span className="font-mono text-xs">{project.stack.join(" · ")}</span>,
          },
        ]}
        repository={project.repository}
        repositoryCta={t("viewRepository")}
      />

      <div className="border-t border-border">
        <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <TableOfContents
              label={t("onThisPage")}
              items={sections.map(({ id, title }) => ({ id, title }))}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-16 lg:col-span-9">
            {sections.map((section, i) => (
              <Section key={section.id} id={section.id} index={i + 1} title={section.title}>
                {section.content}
              </Section>
            ))}
          </div>
        </Container>
      </div>

      <div className="border-t border-border">
        <Container className="py-12">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6 rounded-card py-4"
          >
            <span className="flex flex-col gap-1">
              <span className="font-mono text-xs tracking-[0.14em] text-muted uppercase">
                {t("next")}
              </span>
              <span className="text-[clamp(1.5rem,3vw,2rem)] font-medium tracking-[-0.03em]">
                {next.title}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-6 text-muted transition-[color,transform] group-hover:text-foreground motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </Container>
      </div>
    </article>
  );
}
