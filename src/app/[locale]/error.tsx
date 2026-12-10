"use client";

import { useI18n } from "@/components/I18nProvider";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const { dict } = useI18n();
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <h1 className="font-display text-3xl font-semibold">
        {dict.errors.generic}
      </h1>
      <button type="button" onClick={reset} className="btn-gold mt-8">
        {dict.common.retry}
      </button>
    </section>
  );
}
