import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Lab } from "@/components/sections/Lab";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import type { Locale } from "@/i18n/routing";

export default function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);

  return (
    <>
      <PersonJsonLd locale={locale as Locale} />
      <Hero />
      <About />
      <Stack />
      <Projects />
      <Lab />
      <Contact />
    </>
  );
}
