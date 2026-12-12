# Clinic Studio — business website (English + Arabic)

A bilingual website for a freelance studio that builds websites for doctors and clinics.
Built with **Next.js** and **Tailwind CSS**.

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (version 20 or newer).
2. Open a terminal in this folder and run:

   ```bash
   npm install
   ```

   ```bash
   npm run dev
   ```

3. Open <http://localhost:3000> in your browser. Edit a file, save, and the page updates.

## Where to change things

| You want to change…                        | Edit this file                         |
| ------------------------------------------ | -------------------------------------- |
| Business name, WhatsApp number, email, prices | `src/config/site.ts`                |
| Any English text                           | `src/dictionaries/en.json`             |
| Any Arabic text                            | `src/dictionaries/ar.json`             |
| Brand colours                              | `src/app/globals.css` (the `@theme` block) |
| Header / footer                            | `src/components/Header.tsx`, `Footer.tsx` |

Rule: when you add text to `en.json`, add the same key to `ar.json`.

## How the project is organized

```
src/
  app/[lang]/          ← one folder per page; [lang] is "en" or "ar"
    layout.tsx         ← wraps every page (header, footer, fonts, right-to-left for Arabic)
    page.tsx           ← Home        (/en, /ar)
    services/page.tsx  ← Packages    (/en/services)
    demo/page.tsx      ← Demo clinic (/en/demo)
    about/page.tsx     ← About
    contact/page.tsx   ← Contact
  components/          ← reusable pieces (header, footer, contact form, icons)
  config/site.ts       ← your business settings
  dictionaries/        ← all the words, in English and Arabic
  proxy.ts             ← sends visitors to /en or /ar based on their browser language
```

## Before going live

- [ ] Choose the final business name and update `src/config/site.ts`
- [ ] Put in your real WhatsApp number and email
- [ ] Set prices and currency for your market
- [ ] Rewrite the About page in your own words
- [ ] Buy a domain and deploy to [Vercel](https://vercel.com) (connect the GitHub repository; it builds automatically)
