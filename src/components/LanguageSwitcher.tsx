"use client";

// Switches between English and Arabic while staying on the same page.
// Example: /en/services  <->  /ar/services
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/config/site";

export default function LanguageSwitcher({
  lang,
  label,
}: {
  lang: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const other: Locale = lang === "en" ? "ar" : "en";
  const href = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`);

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className="rounded-full border border-brand-100 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-50"
    >
      {label}
    </Link>
  );
}
