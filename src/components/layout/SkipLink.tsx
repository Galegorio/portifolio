import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("Nav");

  return (
    <a
      href="#content"
      className="focus:rounded-button focus:bg-foreground focus:text-background sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:text-sm"
    >
      {t("skipToContent")}
    </a>
  );
}
