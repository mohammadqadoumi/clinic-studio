import type { Metadata } from "next";
import { loadPage } from "@/lib/page";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { dict } = await loadPage(params);
  return { title: dict.about.title };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { dict } = await loadPage(params);
  const t = dict.about;

  return (
    <>
      <PageHeader title={t.title} />
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="max-w-3xl space-y-5 text-lg text-muted">
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold text-brand-900">{t.valuesTitle}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {t.values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-brand-50 p-6">
              <h3 className="font-semibold text-brand-900">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
