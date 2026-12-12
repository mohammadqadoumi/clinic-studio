import type { Metadata } from "next";
import { loadPage } from "@/lib/page";
import PageHeader from "@/components/PageHeader";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/demo">): Promise<Metadata> {
  const { dict } = await loadPage(params);
  return { title: dict.demo.title };
}

// A fictional clinic website shown inside a "browser window",
// so doctors can see what they would get.
export default async function DemoPage({ params }: PageProps<"/[lang]/demo">) {
  const { dict } = await loadPage(params);
  const t = dict.demo;
  const c = t.clinic;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <section className="mx-auto max-w-5xl px-5 pb-16">
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
          {t.notice}
        </p>

        {/* Browser window frame */}
        <div className="overflow-hidden rounded-2xl border border-brand-100 shadow-xl">
          <div className="flex items-center gap-2 border-b border-brand-100 bg-gray-50 px-4 py-3" dir="ltr">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-green-400" />
            <span className="ms-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-muted">
              brightsmile-clinic.example
            </span>
          </div>

          {/* The demo clinic's own website */}
          <div className="bg-white">
            <div className="bg-gradient-to-br from-sky-600 to-sky-800 px-6 py-14 text-white sm:px-12">
              <p className="text-sm opacity-90">{c.doctor}</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{c.name}</h2>
              <p className="mt-3 max-w-xl opacity-90">{c.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold">
                  <WhatsAppIcon className="size-4" />
                  {c.book}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold">
                  <PhoneIcon className="size-4" />
                  {c.call}
                </span>
              </div>
            </div>

            <div className="grid gap-8 px-6 py-10 sm:px-12 md:grid-cols-3">
              <div className="md:col-span-2">
                <h3 className="text-xl font-bold text-sky-900">{c.servicesTitle}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {c.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 rounded-xl bg-sky-50 px-4 py-3 text-sm">
                      <CheckIcon className="size-4 text-sky-600" />
                      {s}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-xl font-bold text-sky-900">{c.aboutTitle}</h3>
                <p className="mt-2 text-muted">{c.aboutText}</p>
              </div>

              <div className="space-y-6">
                <div className="rounded-xl border border-sky-100 p-5">
                  <h3 className="font-bold text-sky-900">{c.hoursTitle}</h3>
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {c.hours.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-sky-100 p-5">
                  <h3 className="font-bold text-sky-900">{c.locationTitle}</h3>
                  <p className="mt-2 text-sm text-muted">{c.location}</p>
                  <div className="mt-3 grid h-28 place-items-center rounded-lg bg-sky-50 text-xs text-sky-700">
                    Google Maps
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
