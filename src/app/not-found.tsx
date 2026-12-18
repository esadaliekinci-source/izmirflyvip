import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { LOCALE_LABELS, LOCALES, localePath } from "@/lib/i18n/config";
import "./globals.css";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: false },
};

/** Site-wide 404 for unknown URLs (Turkish, with links to every language's home page). */
export default function GlobalNotFound() {
  const dict = getDictionary("tr");
  return (
    <html lang="tr">
      <body className="min-h-screen bg-ink text-white">
        <main className="container-x flex min-h-screen flex-col items-center justify-center text-center">
          <p className="gold-text font-display text-8xl font-semibold" aria-hidden="true">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold">{dict.notFound.title}</h1>
          <p className="mt-3 max-w-md text-white/60">{dict.notFound.text}</p>
          <Link href="/" className="btn-gold mt-8">
            {dict.notFound.home}
          </Link>
          <nav aria-label={dict.footer.languages} className="mt-8 flex flex-wrap justify-center gap-2">
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={localePath(l, "/")}
                hrefLang={l}
                lang={l}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/70 hover:text-white"
              >
                {LOCALE_LABELS[l]}
              </Link>
            ))}
          </nav>
        </main>
      </body>
    </html>
  );
}
