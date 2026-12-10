import type { ReactNode } from "react";

/** Re-mounts on every navigation, which gives smooth page transitions via pure CSS. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
