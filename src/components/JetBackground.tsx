import Image from "next/image";

/**
 * Static page backdrop: a private jet in a dark hangar (black and white), fixed behind everything.
 * Nothing moves. The photo is already very dark, so only a faint veil is needed to keep text readable.
 */
export default function JetBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden bg-[#090909]">
      {/* Phones are tall and narrow, so a full-screen crop cuts the wings off. There the whole photo is shown as a
          centred band (wide enough that the whole jet, wings included, fits on screen); from sm up it covers the screen as before. */}
      <div className="absolute left-1/2 top-[42%] aspect-[3/2] w-[120vw] -translate-x-1/2 -translate-y-1/2 sm:inset-0 sm:left-0 sm:top-0 sm:aspect-auto sm:w-auto sm:translate-x-0 sm:translate-y-0">
        <Image
          src="/bg/jet-hangar.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 639px) 120vw, 100vw"
          quality={85}
          className="object-cover object-[50%_55%]"
        />
      </div>
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
