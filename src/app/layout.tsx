import type { ReactNode } from "react";

/**
 * Pass-through root layout. The real <html> documents live in app/[locale]/layout.tsx and
 * app/admin/layout.tsx; this file only exists so app/not-found.tsx can render a proper 404 page.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
