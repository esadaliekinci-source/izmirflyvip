"use client";

import Image from "next/image";
import { m, useReducedMotion } from "framer-motion";

/**
 * The hero Vito: slides in slightly from the right on load and settles, then idles with a light suspension bob.
 * Speed streaks sweep past while it arrives.
 */
export default function HeroCar() {
  const reduce = useReducedMotion();
  const streaks = [
    { top: "22%", w: "38%", d: 0.0 },
    { top: "40%", w: "52%", d: 0.12 },
    { top: "58%", w: "44%", d: 0.06 },
    { top: "74%", w: "60%", d: 0.18 },
  ];

  return (
    <div className="relative w-[92%] sm:w-[72%] lg:w-full">
      {!reduce &&
        streaks.map((s) => (
          <m.span
            key={s.top}
            className="absolute right-0 h-px bg-gradient-to-l from-transparent via-white/50 to-transparent"
            style={{ top: s.top, width: s.w }}
            initial={{ x: "-120%", opacity: 0 }}
            animate={{ x: "160%", opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.6, delay: s.d, ease: "easeOut" }}
          />
        ))}

      <m.div
        // The image is visible from the first frame (it is the page's main image, so it must not
        // start transparent); it only slides the last few percent into place.
        initial={reduce ? false : { x: "12%" }}
        animate={{ x: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="lg:animate-float">
          <Image
            src="/vehicles/vito-hero.jpg"
            alt="Mercedes Vito VIP"
            width={1334}
            height={750}
            priority
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 72vw, 55vw"
            className="relative mx-auto block h-auto w-full rounded-3xl border border-white/10 lg:shadow-[0_30px_60px_rgba(0,0,0,0.6)] lg:[mask-image:radial-gradient(ellipse_at_center,#000_66%,transparent_100%)]"
          />
        </div>
      </m.div>
    </div>
  );
}
