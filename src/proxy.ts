// Runs before every page request.
// If someone visits a page without a language in the address
// (for example "/" or "/services"), we send them to the right
// language version ("/ar/services" or "/en/services") based on
// their browser's language setting.

import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/config/site";

function preferredLocale(request: NextRequest) {
  // Example header: "ar-JO,ar;q=0.9,en-US;q=0.8,en;q=0.7"
  const header = request.headers.get("accept-language") ?? "";
  const languages = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  const match = languages.find((l) =>
    (locales as readonly string[]).includes(l.lang),
  );
  return match?.lang ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals and files such as images and the favicon.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
