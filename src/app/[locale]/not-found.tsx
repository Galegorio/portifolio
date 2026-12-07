import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
      <p className="font-mono text-sm opacity-60">404</p>
      <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="opacity-70">{t("description")}</p>
      <Link href="/" className="mt-2 underline underline-offset-4">
        {t("back")}
      </Link>
    </main>
  );
}
