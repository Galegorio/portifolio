import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("Nav");

  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-button focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
    >
      {t("skipToContent")}
    </a>
  );
}
