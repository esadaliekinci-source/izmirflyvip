import Script from "next/script";

/** Dependency-free equivalent of @vercel/speed-insights: loads Vercel's first-party script. */
export default function VercelSpeedInsights() {
  return (
    <Script
      src="/_vercel/speed-insights/script.js"
      strategy="afterInteractive"
    />
  );
}
