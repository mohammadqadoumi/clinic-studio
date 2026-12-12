import type { Metadata } from "next";
import { site } from "@/config/site";
import { loadPage } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";
import PageHeader from "@/components/PageHeader";
import { CheckIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { dict } = await loadPage(params);
  return { title: dict.services.title };
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang, dict } = await loadPage(params);
  const t = dict.services;

  const money = (amount: number) =>
    // English: "JOD 150" · Arabic: "150 د.أ."
    new Intl.NumberFormat(lang, {
      style: "currency",
      currency: site.currency,
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    }).format(amount);

  // The order of the cards. "price: null" means a custom quote.
  const packages = [
    { key: "starter", price: site.prices.starter, popular: false },
    { key: "booking", price: site.prices.booking, popular: true },
    { key: "telemedicine", price: site.prices.telemedicine, popular: false },
    { key: "clinic", price: null, popular: false },
  ] as const;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {packages.map(({ key, price, popular }) => {
            const pkg = t.packages[key];
            return (
              <div
                key={key}
                className={`flex flex-col rounded-2xl border p-6 ${
                  popular ? "border-brand-600 ring-2 ring-brand-600" : "border-brand-100"
                }`}
              >
                {popular && (
                  <span className="mb-3 self-start rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                    {t.popular}
                  </span>
                )}
                <h2 className="text-lg font-bold text-brand-900">{pkg.name}</h2>
                <p className="mt-2 text-sm text-muted">{pkg.desc}</p>
                <p className="mt-5 text-brand-900">
                  {price === null ? (
                    <span className="text-xl font-bold">{t.customQuote}</span>
                  ) : (
                    <>
                      <span className="text-sm text-muted">{t.from} </span>
                      <span className="inline-block text-3xl font-bold">{money(price)}</span>
                    </>
                  )}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-600" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`${dict.contact.messageIntro} (${pkg.name})`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 rounded-full px-4 py-2.5 text-center text-sm font-semibold ${
                    popular ? "bg-brand-600 text-white hover:bg-brand-700" : "border border-brand-600 text-brand-700 hover:bg-brand-50"
                  }`}
                >
                  {t.choose}
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-8 rounded-xl bg-brand-50 p-4 text-center text-sm text-brand-900">{t.monthlyNote}</p>
      </section>
    </>
  );
}
