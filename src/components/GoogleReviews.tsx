import { Star } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { LOCALE_LABELS, type Locale } from "@/lib/i18n/config";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
  latestReviews,
  maskName,
  reviewDateLabel,
} from "@/lib/reviews";

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex items-center gap-0.5 text-gold"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={`h-4 w-4 ${n <= rating ? "fill-current" : "text-white/45"}`}
        />
      ))}
    </div>
  );
}

export default function GoogleReviews({
  dict,
  locale,
}: {
  dict: Dictionary;
  locale: Locale;
}) {
  const reviews = latestReviews(3);
  if (reviews.length === 0) return null;

  const ratingText = GOOGLE_RATING.toFixed(1);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:items-stretch">
      <div className="card flex flex-col items-center justify-center p-7 text-center">
        <p className="eyebrow">{dict.googleReviews.eyebrow}</p>
        <p className="mt-3 font-display text-5xl font-semibold text-gold">
          {ratingText}
        </p>
        <div className="mt-3">
          <Stars
            rating={Math.round(GOOGLE_RATING)}
            label={fmt(dict.googleReviews.starsAria, { rating: ratingText })}
          />
        </div>
        <p className="mt-2 text-sm text-white/60">
          {GOOGLE_REVIEW_COUNT === null
            ? dict.googleReviews.ratingLabel
            : fmt(dict.googleReviews.basedOn, { count: GOOGLE_REVIEW_COUNT })}
        </p>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost mt-6 w-full !py-2.5 text-sm"
        >
          {dict.googleReviews.readAll}
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {reviews.map((review, index) => (
          <article
            key={`review-${index}`}
            className="card flex h-full flex-col p-5"
          >
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 font-display text-lg font-semibold text-gold"
              >
                {review.name.charAt(0).toLocaleUpperCase("tr")}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {maskName(review.name)}
                </p>
                <p className="text-xs text-white/60">
                  {reviewDateLabel(review.date, locale)}
                  {review.lang !== locale && (
                    <span lang={review.lang}> · {LOCALE_LABELS[review.lang]}</span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-3">
              <Stars
                rating={review.rating}
                label={fmt(dict.googleReviews.starsAria, { rating: review.rating })}
              />
            </div>

            <p
              lang={review.lang}
              className="mt-3 line-clamp-4 text-sm leading-relaxed text-white/75"
            >
              {review.text}
            </p>

            <p className="mt-auto pt-3 text-xs font-medium text-white/60">
              Google
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
