import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/lib/i18n";
import { LOCALES } from "@/lib/i18n/config";
import {
  LEGAL_SLUGS,
  LEGAL_UPDATED,
  getLegalDoc,
  type LegalSlug,
} from "@/lib/legal";
import { pageMetadata, resolveLocale } from "@/lib/seo";
import { breadcrumbNode } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    LEGAL_SLUGS.map((slug) => ({ locale, slug })),
  );
}

function isSlug(s: string): s is LegalSlug {
  return (LEGAL_SLUGS as string[]).includes(s);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const doc = getLegalDoc(locale, slug);
  return pageMetadata(locale, `/legal/${slug}`, doc);
}

export default async function LegalPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const dict = getDictionary(locale);
  const doc = getLegalDoc(locale, slug);

  return (
    <>
      <JsonLd data={breadcrumbNode(locale, `/legal/${slug}`, doc.title)} />
      <PageHero
        title={doc.title}
        subtitle={`${dict.footer.legalUpdated}: ${LEGAL_UPDATED}`}
      />
      <section className="container-x py-12 sm:py-16">
        <article className="card mx-auto max-w-3xl space-y-8 p-6 sm:p-10">
          {locale !== "tr" && locale !== "en" && (
            <p className="rounded-xl bg-gold/10 px-4 py-3 text-sm text-gold-light">
              {dict.footer.legalNote}
            </p>
          )}
          {doc.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-xl font-semibold">
                {s.heading}
              </h2>
              <div className="mt-3 space-y-3 leading-relaxed text-white/70">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </article>
      </section>
    </>
  );
}
