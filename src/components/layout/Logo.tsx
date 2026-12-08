import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Provisional typographic logo ("lr."). Not the final identity. */
export function Logo({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("Nav");

  return (
    <Link
      href="/"
      onClick={onNavigate}
      className="text-lg font-semibold tracking-[-0.04em] text-foreground transition-opacity duration-200 hover:opacity-70"
    >
      lr<span className="text-muted">.</span>
      {/* Visible text stays in the accessible name (WCAG 2.5.3 Label in Name). */}
      <span className="sr-only"> {t("home")}</span>
    </Link>
  );
}
