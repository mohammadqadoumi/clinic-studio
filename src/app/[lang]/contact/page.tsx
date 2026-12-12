import type { Metadata } from "next";
import { site } from "@/config/site";
import { loadPage } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { MailIcon, WhatsAppIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { dict } = await loadPage(params);
  return { title: dict.contact.title };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { dict } = await loadPage(params);
  const t = dict.contact;

  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          <a
            href={whatsappLink(t.messageIntro)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 rounded-2xl border border-brand-100 p-5 hover:bg-brand-50"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white">
              <WhatsAppIcon />
            </span>
            <span>
              <span className="block font-semibold text-brand-900">{t.whatsappTitle}</span>
              <span className="block text-sm text-muted">{t.whatsappText}</span>
            </span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-start gap-4 rounded-2xl border border-brand-100 p-5 hover:bg-brand-50"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
              <MailIcon />
            </span>
            <span>
              <span className="block font-semibold text-brand-900">{t.emailTitle}</span>
              <span className="block text-sm text-muted" dir="ltr">{site.email}</span>
            </span>
          </a>
        </div>

        <div className="rounded-2xl border border-brand-100 p-6 md:col-span-3">
          <h2 className="mb-5 text-xl font-bold text-brand-900">{t.formTitle}</h2>
          <ContactForm
            labels={{
              name: t.name,
              clinic: t.clinic,
              message: t.message,
              send: t.send,
              note: t.note,
              messageIntro: t.messageIntro,
            }}
          />
        </div>
      </section>
    </>
  );
}
