import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { AmbientGlow } from "@/components/effects/AmbientGlow";
import { GridBackground } from "@/components/effects/GridBackground";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/routing";

// Phase 2 shell: hero frame with the lighting layers, plus section stubs so the
// navigation (anchors, active state) can be exercised. Real content arrives in Phase 3.
const sections = [
  { id: "about", key: "about" },
  { id: "stack", key: "stack" },
  { id: "projects", key: "projects" },
  { id: "lab", key: "lab" },
  { id: "contact", key: "contact" },
] as const;

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  const t = useTranslations("Home");
  const s = useTranslations("Sections");

  return (
    <>
      <section className="pt-nav relative isolate overflow-hidden">
        <AmbientGlow className="-z-10" />
        <GridBackground className="-z-10" />
        <Container className="flex min-h-[78svh] flex-col justify-center gap-6 py-24">
          <p className="text-muted flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.16em] uppercase">
            <span>{t("location")}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="bg-status size-1.5 rounded-full" />
              {t("available")}
            </span>
          </p>
          <h1 className="text-[clamp(3rem,9vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.045em]">
            {t("name")}
          </h1>
          <p className="text-muted text-[clamp(1.25rem,2.4vw,1.75rem)] tracking-[-0.02em]">
            {t("role")}{" "}
            <span className="text-muted/80 font-mono text-base">— Backend · Python</span>
          </p>
        </Container>
      </section>

      {sections.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-title`}
          className="border-border border-t py-24 md:py-32"
        >
          <Container>
            <SectionHeading
              id={`${section.id}-title`}
              index={String(i + 1).padStart(2, "0")}
              label={s(section.key)}
              title={s(section.key)}
              description={t("placeholder")}
            />
          </Container>
        </section>
      ))}
    </>
  );
}
