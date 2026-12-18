"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Loads only the animation features the site uses (domAnimation) instead of the full motion bundle.
 * Components use the lightweight `m.*` elements; `strict` throws if a full `motion.*` slips back in.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
