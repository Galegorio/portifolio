"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

/**
 * next-themes renders an inline <script> that applies the theme before paint. It only matters
 * in the server HTML. When React mounts the provider on the client (the 404 boundary, or a root
 * layout re-render), it would create that <script> again, which never runs and makes React warn.
 * Marking it as a data block on the client avoids the warning; the provider's own effect applies
 * the theme there. suppressHydrationWarning covers the server/client `type` difference.
 */
const scriptProps =
  typeof window === "undefined"
    ? { suppressHydrationWarning: true }
    : { type: "text/plain", suppressHydrationWarning: true };

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
