import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Run on every page route; skip API routes, Next.js internals and static files.
  // Note: the generic `.*\..*` exclusion suggested by next-intl stops matching
  // locale routes in Next.js 16.5, so static files are excluded by extension.
  matcher:
    "/((?!api|_next|_vercel|[^?]*\.(?:ico|png|jpe?g|gif|webp|avif|svg|pdf|txt|xml|json|webmanifest|woff2?|html)$).*)",
};
