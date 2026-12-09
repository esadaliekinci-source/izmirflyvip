import type { Metadata } from "next";
import AccountPanel from "@/components/AccountPanel";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/account", getDictionary(locale).meta.account, { noindex: true });
}

export default async function AccountPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero title={dict.account.title} subtitle={dict.account.subtitle} />
      <section className="container-x py-12 sm:py-16">
        <AccountPanel />
      </section>
    </>
  );
}
