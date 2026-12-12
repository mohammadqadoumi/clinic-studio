import { site, type Locale } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";

export default function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-brand-100 bg-brand-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-brand-900">{site.name[lang]}</span> · {dict.footer.tagline}
        </p>
        <p>
          © {site.name[lang]}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
