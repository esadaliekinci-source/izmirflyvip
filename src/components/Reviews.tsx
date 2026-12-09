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
    <span className="inline-flex" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn(size, n <= value ? "fill-gold text-gold" : "text-white/25")} />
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

      {reviews.length === 0 ? (
        <p className="text-center text-white/60">{t.empty}</p>
      ) : (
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
          <div className="flex justify-center py-6"><Loader2 className="h-5 w-5 animate-spin text-gold" /></div>
        ) : !loggedIn ? (
          <>
            <p className="mt-2 text-sm text-white/60">{t.loginPrompt}</p>
            <Link href={localePath(locale, "/account")} className="btn-gold mt-5 inline-flex">{t.loginCta}</Link>
          </>
        ) : done ? (
          <p role="status" className="mt-3 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{t.thanks}</p>
        ) : (
          <form onSubmit={submit} className="mt-4 space-y-4">
            <div>
              <span className="label">{t.ratingLabel}</span>
              <div className="flex gap-1" role="radiogroup" aria-label={t.ratingLabel}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n}`}
                    onClick={() => setRating(n)}
                    className="rounded-lg p-1 transition hover:scale-110"
                  >
                    <Star className={cn("h-7 w-7", n <= rating ? "fill-gold text-gold" : "text-white/30")} />
                  </button>
                ))}
              </div>
            </div>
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
            <button type="submit" disabled={busy || rating === 0} className="btn-gold w-full sm:w-auto">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {busy ? t.sending : t.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
