// Loads the text for each language from the dictionaries folder.
// All words on the site live in src/dictionaries/en.json and ar.json,
// so you can change any text without touching the page code.

import { locales, type Locale } from "@/config/site";

const dictionaries = {
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  ar: () => import("@/dictionaries/ar.json").then((m) => m.default),
};

export type Dictionary = Awaited<ReturnType<(typeof dictionaries)["en"]>>;

// Checks that a value from the URL (like "en" or "ar") is a language we support.
export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDictionary = (lang: Locale): Promise<Dictionary> =>
  dictionaries[lang]();
