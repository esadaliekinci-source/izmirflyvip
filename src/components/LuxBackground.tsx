import Image from "next/image";

/**
 * Fixed VIP backdrop: İzmir photos cross-fade slowly (soft Ken Burns zoom) under a dark navy/gold veil,
 * with a field of twinkling gold "stars". Pure CSS animation, no JavaScript, server and client render the same.
 */
// [file name in /public/bg, vertical focus point used when a tall photo is cropped to a wide screen]
const SHOW = [
  ["saat-kulesi", "42%"],
  ["efes-kutuphane", "32%"],
  ["koy", "55%"],
  ["alacati", "58%"],
  ["efes-tiyatro", "52%"],
  ["cesme", "45%"],
  ["karsiyaka", "60%"],
] as const;
const SLIDE_SECONDS = 9;

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STARS = (() => {
  const r = rng(20261209);
  return Array.from({ length: 70 }, () => ({
    left: +(r() * 100).toFixed(2),
    top: +(r() * 100).toFixed(2),
    size: +(1 + r() * 1.8).toFixed(2),
    dur: +(3 + r() * 5).toFixed(2),
    delay: +(-r() * 8).toFixed(2),
  }));
})();

export default function LuxBackground() {
  const cycle = SHOW.length * SLIDE_SECONDS;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink">
      {SHOW.map(([name, focus], i) => (
        <Image
          key={name}
          src={`/bg/show-${name}.webp`}
          alt=""
          fill
          sizes="100vw"
          quality={85}
          priority={i === 0}
          className="lux-slide object-cover"
          style={{
            objectPosition: `50% ${focus}`,
            ["--cycle" as string]: `${cycle}s`,
            // shifted back a little so the first photo is already fully visible when the page loads
            ["--delay" as string]: `${(i * SLIDE_SECONDS - cycle * 0.035).toFixed(2)}s`,
            ["--zoom" as string]: `${SLIDE_SECONDS * 3}s`,
          }}
        />
      ))}

      {/* VIP veil: navy to black, with warm gold glows so photos stay visible but text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink/80" />
      {/* extra dark column behind the content so photos never fight with text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_50%_50%,rgba(6,10,20,0.55),transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_85%_0%,rgba(40,70,140,0.22),transparent_65%),radial-gradient(800px_520px_at_5%_100%,rgba(212,175,90,0.07),transparent_65%)]" />
      <div className="absolute inset-0 shadow-[inset_0_0_220px_rgba(0,0,0,0.65)]" />

      {STARS.map((s, i) => (
        <span
          key={i}
          className="lux-star absolute rounded-full bg-gold-light"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            ["--dur" as string]: `${s.dur}s`,
            ["--delay" as string]: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
