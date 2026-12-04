import { NextResponse, type NextRequest } from "next/server";

// Kept self-contained on purpose: Proxy may be deployed separately from the app
// bundle, so it should not depend on shared modules (see Next.js Proxy docs).
const LOCALES = ["pt", "en"] as const;
const DEFAULT_LOCALE = "pt";

/** Pick the best supported locale from an Accept-Language header. */
function negotiateLocale(header: string | null): (typeof LOCALES)[number] {
  // Crawlers usually send no header: serve the primary (Portuguese) version.
  if (!header) return DEFAULT_LOCALE;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { base: tag.toLowerCase().split("-")[0], q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((entry) => entry.base && Number.isFinite(entry.q) && entry.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { base } of ranked) {
    if (base === "pt") return "pt";
    if (base === "en") return "en";
  }
  // Anyone who is neither Portuguese- nor English-speaking gets English.
  return "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  const locale = negotiateLocale(request.headers.get("accept-language"));
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  // Skip Next internals and any path with a file extension (CVs, images, robots.txt…).
  matcher: ["/((?!_next|api|assets|.*\\..*).*)"],
};
