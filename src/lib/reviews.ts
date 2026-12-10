import { siteConfig } from "./config";
import type { Locale } from "./i18n/config";

export type GoogleReview = {
  name: string;
  rating: number;
  daysAgo: number;
  text: string;
  lang: "tr" | "de" | "en" | "ru";
};

/** Real Google reviews supplied by the business. Newest first is derived from `daysAgo`. */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "N. Ç.",
    rating: 5,
    daysAgo: 5,
    lang: "tr",
    text: "İzmir havalimanından Afyon'a uzun yol olmasına rağmen hiç yorulmadık, araç çok rahattı. Hizmet kalitesi ve ilgi bizi çok memnun etti.⭐⭐⭐⭐⭐",
  },
  {
    name: "A. Ç.",
    rating: 5,
    daysAgo: 5,
    lang: "tr",
    text: "İzmir havalimanindan afyona yolculuğumuz konforlu geçti. Araç içi o kadar güzeldi ki tavandan yıldız kayıyordu. Süper bir hizmet aldık. İzmir fly vip transfere teşekkür ederiz.",
  },
  {
    name: "H. G.",
    rating: 5,
    daysAgo: 30,
    lang: "tr",
    text: "İzmir Adnan Menderes Havalimanı’ndan Manisa’ya gerçekleştirdiğimiz yolculukta her şey çok güzeldi. Araç temiz, konforlu ve bakımlıydı. Şoförümüz güler yüzlü, …",
  },
  {
    name: "H. D.",
    rating: 5,
    daysAgo: 60,
    lang: "de",
    text: "Der Transfer war hervorragend! Die Abholung für die Strecke von İzmir nach Denizli verlief völlig reibungslos. Es war ein sehr exklusiver VIP-Transfer. Ich kann …",
  },
  {
    name: "A. D.",
    rating: 5,
    daysAgo: 60,
    lang: "tr",
    text: "İzmir havalimanından ailecek Didime çok güzel bir yolculuk yaptık. Araç konforluydu çeşitli içecek ikramı vardı. TV vardı filim izleyerek gittik. Şoför bey bizimle çok ilgilendi. Teşekkür ediyoruz. Transfer ihtiyacımız olursa tekrar arayacağım.",
  },
  {
    name: "A. D.",
    rating: 5,
    daysAgo: 150,
    lang: "tr",
    text: "İzmir Fly vip transfer hizmetlerimize çok teşekkür ederim. Ben yalnız yolculuk yaptım, İzmir havalimandan çeşmeye ve donuşu, çok memnun kaldım. Servis, konfor , ama en önemli güvenlik. Tavsiye ederim!",
  },
  {
    name: "M.",
    rating: 5,
    daysAgo: 180,
    lang: "tr",
    text: "Gerçekten çok kaliteli ve profesyonel bir transfer hizmeti aldık. Araç çok temiz ve konforluydu, şoför ise son derece güler yüzlü ve dakikti. Yolculuk boyunca …",
  },
];

/** All supplied reviews are 5/5; keep the summary driven by the real data. */
export const GOOGLE_RATING =
  GOOGLE_REVIEWS.reduce((sum, review) => sum + review.rating, 0) /
  GOOGLE_REVIEWS.length;

/** Set this when the total number of Google reviews is known; null hides the count. */
export const GOOGLE_REVIEW_COUNT: number | null = null;

export const GOOGLE_REVIEWS_URL = siteConfig.gbpUrl || siteConfig.mapsUrl;

export function latestReviews(limit = 3): GoogleReview[] {
  return [...GOOGLE_REVIEWS]
    .sort((a, b) => a.daysAgo - b.daysAgo)
    .slice(0, limit);
}

/** "Ad Soyad" -> "A. S." — keeps reviewers anonymous in the UI. */
export function maskName(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}.`)
    .join(" ");
}

/** "5 gün önce" / "5 days ago" etc., using the active locale. */
export function relativeReviewDate(daysAgo: number, locale: Locale): string {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  if (daysAgo < 30) return rtf.format(-daysAgo, "day");
  if (daysAgo < 365) return rtf.format(-Math.round(daysAgo / 30), "month");
  return rtf.format(-Math.round(daysAgo / 365), "year");
}
