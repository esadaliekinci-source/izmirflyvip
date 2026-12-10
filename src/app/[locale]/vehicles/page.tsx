import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import VehicleShowcase from "@/components/VehicleShowcase";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/seo";
import { breadcrumbNode } from "@/lib/structured-data";
import { getActiveVehicles } from "@/lib/vehicles";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/vehicles", getDictionary(locale).meta.vehicles);
}

export default async function VehiclesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const vehicles = await getActiveVehicles();

  return (
    <>
      <JsonLd
        data={breadcrumbNode(locale, "/vehicles", dict.vehiclesPage.title)}
      />
      <PageHero
        title={dict.vehiclesPage.title}
        subtitle={dict.vehiclesPage.subtitle}
      />
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.08} className="h-full">
              <VehicleShowcase
                vehicle={v}
                dict={dict}
                locale={locale}
                cta={dict.vehiclesPage.cta}
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-white/60">
          {dict.vehiclesPage.note}
        </p>
      </section>
    </>
  );
}
