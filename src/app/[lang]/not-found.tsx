import Link from "next/link";

// Shown when a page doesn't exist. It has no access to the language,
// so it shows both English and Arabic.
export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-6xl font-bold text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-brand-900">Page not found</h1>
      <p className="mt-1 text-xl font-bold text-brand-900" lang="ar" dir="rtl">
        الصفحة غير موجودة
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/en" className="rounded-full bg-brand-600 px-5 py-2.5 font-semibold text-white">
          Home
        </Link>
        <Link href="/ar" className="rounded-full border border-brand-600 px-5 py-2.5 font-semibold text-brand-700">
          الرئيسية
        </Link>
      </div>
    </section>
  );
}
