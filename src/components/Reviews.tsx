"use client";

import { Loader2, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, api } from "@/lib/client-api";
import { cn } from "@/lib/cn";
import { fmt } from "@/lib/i18n";
import { localePath } from "@/lib/i18n/config";
import { useI18n } from "./I18nProvider";

export type PublicReview = { id: string; authorName: string; rating: number; text: string; createdAt: string };

function Stars({ value, size = "h-4 w-4" }: { value: number; size?: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={cn(size, n <= value ? "fill-gold text-gold" : "text-white/45")} />
      ))}
    </span>
  );
}

/** Approved reviews + the form for logged-in customers (new reviews wait for the owner's approval). */
export default function Reviews({ reviews }: { reviews: PublicReview[] }) {
  const { dict, locale } = useI18n();
  const t = dict.reviews;
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<{ customer: unknown }>("/api/account/me")
      .then((r) => setLoggedIn(Boolean(r.customer)))
      .catch(() => setLoggedIn(false));
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      setError(t.errors.invalid_request);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await api("/api/reviews", { method: "POST", body: JSON.stringify({ rating, text, locale, website }) });
      setDone(true);
      setText("");
      setRating(0);
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "generic";
      if (code === "unauthorized") setLoggedIn(false);
      const messages = t.errors as Record<string, string>;
      setError(messages[code] ?? t.errors.generic);
    } finally {
      setBusy(false);
    }
  }

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const dateFmt = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : locale, { year: "numeric", month: "long" });

  return (
    <div>
      {reviews.length > 0 && (
        <p className="mb-8 flex items-center justify-center gap-3 text-white/70">
          <Stars value={Math.round(avg)} size="h-5 w-5" />
          {fmt(t.average, { avg: avg.toFixed(1), n: reviews.length })}
        </p>
      )}

      {reviews.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.id} className="card p-6">
              <Stars value={r.rating} />
              <blockquote className="mt-3 whitespace-pre-line text-sm leading-relaxed text-white/80">{r.text}</blockquote>
              <figcaption className="mt-4 text-xs text-white/50">
                <span className="font-semibold text-white/80">{r.authorName}</span> · {dateFmt.format(new Date(r.createdAt))}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="card mx-auto mt-10 max-w-xl p-6 sm:p-8">
        <h3 className="font-display text-xl font-semibold">{t.write}</h3>
        {loggedIn === null ? (
            <div role="status" className="flex justify-center py-6">
            <Loader2 className="h-5 w-5 animate-spin text-gold" aria-hidden="true" />
            <span className="sr-only">{t.sending}</span>
          </div>
        ) : !loggedIn ? (
          <>
            <p className="mt-2 text-sm text-white/60">{t.loginPrompt}</p>
            <Link href={localePath(locale, "/account")} className="btn-gold mt-5 inline-flex">{t.loginCta}</Link>
          </>
        ) : done ? (
          <p role="status" className="mt-3 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{t.thanks}</p>
        ) : (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <fieldset>
              <legend className="label">{t.ratingLabel}</legend>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className="cursor-pointer rounded-lg p-1 transition hover:scale-110 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold">
                    <input
                      type="radio"
                      name="rv-rating"
                      value={n}
                      checked={rating === n}
                      onChange={() => setRating(n)}
                      className="sr-only"
                    />
                    <span className="sr-only">{`${n} / 5`}</span>
                    <Star aria-hidden="true" className={cn("h-7 w-7", n <= rating ? "fill-gold text-gold" : "text-white/45")} />
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="rv-text" className="label">{t.textLabel}</label>
              <textarea
                id="rv-text"
                rows={4}
                minLength={10}
                maxLength={600}
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.textPlaceholder}
                className="field"
              />
            </div>
            <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="absolute left-[-9999px] h-0 w-0 opacity-0" name="website" />
            {error && <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
            <button type="submit" disabled={busy} className="btn-gold w-full sm:w-auto">
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {busy ? t.sending : t.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
