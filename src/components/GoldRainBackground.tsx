import Image from "next/image";

/**
 * Static page backdrop: falling streaks of golden light on black, fixed behind everything. Nothing moves.
 * The photo is bright, so a strong dark veil sits on top to keep text readable.
 */
export default function GoldRainBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden bg-[#050403]">
      <Image
        src="/bg/gold-rain.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={80}
        className="object-cover object-[50%_0%]"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
    </div>
  );
}
