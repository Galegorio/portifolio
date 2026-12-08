import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";
import en from "../../messages/en.json";
import pt from "../../messages/pt.json";

export const ogSize = { width: 1200, height: 630 };

const messages = { pt, en } satisfies Record<Locale, unknown>;

/**
 * Messages for `generateImageMetadata`, which runs at build time without a request,
 * where next-intl's getTranslations would try to read headers.
 */
export function ogMessages(locale: string | undefined) {
  return messages[hasLocale(routing.locales, locale) ? locale : routing.defaultLocale];
}

type OgImageProps = {
  /** Small mono label above the title, e.g. "Projeto · Backend". */
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Bottom-left line, e.g. the personal signature. */
  footer: string;
};

/**
 * Monochrome share image in the site's "studio light" style: dark background, a soft
 * white glow from above and a faint grid. No screenshots, no colours.
 * Uses Geist, the default font bundled with next/og.
 */
export function renderOgImage({ eyebrow, title, subtitle, footer }: OgImageProps) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        backgroundColor: "#101010",
        backgroundImage:
          "radial-gradient(ellipse 70% 60% at 50% -10%, rgba(255,255,255,0.14), transparent 70%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 64px 64px, 64px 64px",
        color: "#f5f5f5",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#a3a3a3" }}
      >
        <span style={{ color: "#f5f5f5", fontSize: 32, letterSpacing: "-0.04em" }}>lr.</span>
        <span style={{ width: 40, height: 1, backgroundColor: "#454545" }} />
        <span style={{ textTransform: "uppercase", letterSpacing: "0.16em" }}>{eyebrow}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{ fontSize: title.length > 22 ? 76 : 96, lineHeight: 1, letterSpacing: "-0.04em" }}
        >
          {title}
        </div>
        <div style={{ fontSize: 32, lineHeight: 1.35, color: "#a3a3a3", maxWidth: 900 }}>
          {subtitle}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #303030",
          paddingTop: 28,
          fontSize: 24,
          color: "#a3a3a3",
        }}
      >
        <span>{footer}</span>
        <span>{new URL(siteConfig.url).host}</span>
      </div>
    </div>,
    ogSize,
  );
}
