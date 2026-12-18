import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import PriceTable from "@/components/PriceTable";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/seo";
import { breadcrumbNode } from "@/lib/structured-data";
import { getPriceList } from "@/lib/vehicles";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/prices", getDictionary(locale).meta.prices);
}

export default async function PricesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const { vehicles, rows } = await getPriceList();

  return (
    <>
      <JsonLd data={breadcrumbNode(locale, "/prices", dict.prices.title)} />
      <PageHero title={dict.prices.title} subtitle={dict.prices.subtitle} />
      <section className="container-x py-12 sm:py-16">
        <PriceTable vehicles={vehicles} rows={rows} />
      </section>
    </>
  );
}
