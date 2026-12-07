"use client";

import { useLocale, useTranslations } from "next-intl";
import { navSections } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

const sectionIds = navSections.map((s) => s.id);

export function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const scrolled = useScrolled();
  const isHome = usePathname() === "/";
  const activeSection = useActiveSection(sectionIds, isHome);

  return (
    <header
      className={cn(
        "h-nav fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-border bg-background/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="max-w-content mx-auto flex h-full w-full items-center justify-between px-6 md:px-8">
        <Logo />

        <nav aria-label={t("label")} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navSections.map((section) => (
              <li key={section.id}>
                <NavLink
                  sectionId={section.id}
                  label={t(section.labelKey)}
                  active={activeSection === section.id}
                />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitcher className="mr-1 hidden md:flex" />
          <ThemeToggle className="hidden md:inline-flex" />
          {/* Re-mount on locale change so the menu closes after switching language. */}
          <MobileMenu key={locale} activeSection={activeSection} />
        </div>
      </div>
    </header>
  );
}
