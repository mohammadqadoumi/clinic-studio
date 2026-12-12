// =====================================================================
// SITE SETTINGS — change your business details here.
// Everything on the website reads from this one file, so you only
// need to edit it once when you choose your final name, number, etc.
// =====================================================================

export const site = {
  // Your business name in each language (placeholder until you choose one).
  name: {
    en: "Clinic Studio",
    ar: "كلينك ستوديو",
  },

  // WhatsApp number in international format, digits only, no "+" or spaces.
  // Example: Jordan 0791234567 -> "962791234567"
  whatsapp: "962786198405",

  // Email shown on the Contact page.
  email: "mohammadqadoumi@gmail.com",

  // Starting prices for each package (shown as "From ...").
  // Change the currency and numbers to suit your local market.
  currency: "JOD",
  prices: {
    starter: 150,
    booking: 300,
    telemedicine: 500,
  },
};

// The languages the site supports. The first one is the default.
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// Arabic is written right-to-left; English left-to-right.
export const direction = (lang: Locale) => (lang === "ar" ? "rtl" : "ltr");
