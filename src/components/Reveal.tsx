"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Slide-up when scrolled into view. Pure CSS transition (runs on the GPU, so it stays smooth on phones even while the
 * page is busy) triggered by ONE shared IntersectionObserver for the whole page (no per-element JS animation).
 * Transform only: opacity on an ancestor would break backdrop-filter in Chrome.
 */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            observer?.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
  }
  return observer;
}

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("rv-in");
      return;
    }
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const style = {
    "--rv-y": `${y}px`,
    "--rv-delay": `${Math.min(delay, 0.24)}s`,
  } as CSSProperties;

  return (
    <div ref={ref} className={`rv${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </div>
  );
}
