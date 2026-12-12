import Link from "next/link";
import { site, type Locale } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import LanguageSwitcher from "./LanguageSwitcher";
import { MenuIcon, WhatsAppIcon } from "./Icons";

export default function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const links = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/demo`, label: dict.nav.demo },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href={`/${lang}`} className="flex items-center gap-2 text-lg font-bold text-brand-900">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white">+</span>
          {site.name[lang]}
        </Link>

        {/* Desktop menu */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted hover:text-brand-700">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher lang={lang} label={dict.nav.switchLanguage} />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 sm:inline-flex"
          >
            <WhatsAppIcon className="size-4" />
            {dict.nav.cta}
          </a>

          {/* Mobile menu: uses <details>, so it works without JavaScript */}
          <details className="group relative md:hidden">
            <summary className="list-none rounded-lg p-1 text-brand-900 [&::-webkit-details-marker]:hidden" aria-label={dict.nav.menu}>
              <MenuIcon />
            </summary>
            <nav className="absolute end-0 mt-3 flex w-56 flex-col rounded-xl border border-brand-100 bg-white p-2 shadow-lg">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-brand-50">
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
