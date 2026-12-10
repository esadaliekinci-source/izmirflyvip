import Script from "next/script";

/** Dependency-free equivalent of @vercel/analytics: loads Vercel's first-party script. */
export default function VercelAnalytics() {
  return (
    <>
      <Script id="va-init" strategy="afterInteractive">
        {`window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };`}
      </Script>
      <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
    </>
  );
}
