import Image from "next/image";

/**
 * Static backdrop: the İzmir photos are stacked down the page, each one framed by black bars above and below
 * (cinema style). Nothing moves. A dark veil sits over every photo so text stays readable.
 * Lives inside a `relative` wrapper that is as tall as the page; whatever does not fit is clipped.
 */
// [file name in /public/bg, vertical focus point used when a tall photo is cropped to a wide band]
const PHOTOS = [
  ["saat-kulesi", "42%"],
  ["efes-kutuphane", "32%"],
  ["koy", "55%"],
  ["alacati", "58%"],
  ["efes-tiyatro", "52%"],
  ["cesme", "45%"],
  ["karsiyaka", "60%"],
] as const;

// listed twice so long pages never run out of photos (the images are cached, only the first screen loads eagerly)
const BANDS = [...PHOTOS, ...PHOTOS];

export default function BarsBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 overflow-hidden bg-black">
      {BANDS.map(([name, focus], i) => (
        <div key={`${name}-${i}`} className="flex h-[max(100svh,40rem)] flex-col bg-black py-[7svh]">
          <div className="relative flex-1 overflow-hidden">
            <Image
              src={`/bg/show-${name}.webp`}
              alt=""
              fill
              sizes="100vw"
              quality={85}
              priority={i === 0}
              className="object-cover"
              style={{ objectPosition: `50% ${focus}` }}
            />
            <div className="absolute inset-0 bg-ink/60" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/50" />
          </div>
        </div>
      ))}
    </div>
  );
}
