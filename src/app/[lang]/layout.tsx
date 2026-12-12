import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import { direction, locales, site } from "@/config/site";
import { loadPage } from "@/lib/page";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "../globals.css";

const latin = Inter({ subsets: ["latin"], variable: "--font-latin" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

// Build both language versions ahead of time, so pages load instantly.
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang, dict } = await loadPage(params);
  return {
    title: { default: site.name[lang], template: `%s | ${site.name[lang]}` },
    description: dict.meta.description,
    alternates: { languages: { en: "/en", ar: "/ar" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang, dict } = await loadPage(params);

  return (
    <html lang={lang} dir={direction(lang)} className={`${latin.variable} ${arabic.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Header lang={lang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
        <FloatingWhatsApp label={dict.nav.cta} />
      </body>
    </html>
  );
}
