import Link from "next/link";
import { loadPage } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/Icons";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, dict } = await loadPage(params);
  const t = dict.home;

  return (
    <>
      {/* Hero: the first thing visitors see */}
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">{t.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-brand-900 sm:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{t.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/services`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
              >
                {t.ctaPrimary}
                <ArrowIcon />
              </Link>
              <Link
                href={`/${lang}/demo`}
                className="inline-flex items-center gap-2 rounded-full border border-brand-600 px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50"
              >
                {t.ctaSecondary}
              </Link>
            </div>
          </div>

          {/* A simple phone mock-up showing a clinic site */}
          <div className="mx-auto w-full max-w-xs">
            <div className="rounded-[2.5rem] border-8 border-brand-900 bg-white p-4 shadow-2xl">
              <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-brand-100" />
              <div className="rounded-2xl bg-brand-600 p-5 text-white">
                <p className="text-xs opacity-80">{dict.demo.clinic.doctor}</p>
                <p className="mt-1 text-lg font-bold leading-snug">{dict.demo.clinic.name}</p>
              </div>
              <ul className="mt-4 space-y-2">
                {dict.demo.clinic.services.slice(0, 3).map((s) => (
                  <li key={s} className="flex items-center gap-2 rounded-xl bg-brand-50 px-3 py-2 text-sm">
                    <CheckIcon className="size-4 text-brand-600" />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-full bg-[#25D366] py-2.5 text-center text-sm font-semibold text-white">
                {dict.demo.clinic.book}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">{t.whyTitle}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.map((item) => (
            <div key={item.title} className="rounded-2xl border border-brand-100 p-6">
              <div className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <CheckIcon />
              </div>
              <h3 className="mt-4 font-semibold text-brand-900">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-brand-50">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">{t.stepsTitle}</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="grid size-9 place-items-center rounded-full bg-brand-600 font-bold text-white">
                  {(i + 1).toLocaleString(lang)}
                </span>
                <h3 className="mt-4 font-semibold text-brand-900">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final call to action */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="rounded-3xl bg-brand-900 px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">{t.finalTitle}</h2>
          <p className="mt-3 text-brand-100">{t.finalText}</p>
          <a
            href={whatsappLink(dict.contact.messageIntro)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white hover:brightness-95"
          >
            <WhatsAppIcon />
            {dict.nav.cta}
          </a>
        </div>
      </section>
    </>
  );
}
