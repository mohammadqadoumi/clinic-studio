import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./i18n";

// Every page calls this first: it checks the language in the URL
// and loads the matching text. Unknown languages show "page not found".
export async function loadPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return { lang, dict };
}
