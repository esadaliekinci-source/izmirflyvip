/**
 * Fixed backdrop: many small, softly floating "islands" (blob-shaped photo tiles of Izmir landmarks)
 * scattered over a dark navy sea. Positions/sizes come from a seeded generator, so server and client match.
 * Pure CSS animation; hidden tiles on phones keep it light.
 */
const PHOTOS = {
  efes: "/bg/efes.webp",
  tower: "/bg/saat-kulesi.webp",
  alacati: "/bg/alacati.webp",
  teras: "/bg/teras.webp",
  tiyatro: "/bg/antik-tiyatro.webp",
  agora: "/bg/agora.webp",
  vapur: "/bg/vapur.webp",
  kordon: "/bg/kordon.webp",
} as const;

type PhotoKey = keyof typeof PHOTOS;

/** Where on each photo the islands may zoom in (x/y ranges in %), so they land on interesting parts. */
const AREAS: Record<PhotoKey, [number, number, number, number]> = {
  efes: [10, 90, 15, 95],
  tower: [40, 60, 5, 95],
  alacati: [5, 95, 5, 90],
  teras: [10, 90, 45, 100],
  tiyatro: [5, 95, 10, 95],
  agora: [10, 90, 5, 95],
  vapur: [20, 95, 38, 95],
  kordon: [8, 92, 25, 80],
};

/** Organic blob outlines (border-radius) */
const BLOBS = [
  "42% 58% 63% 37% / 45% 40% 60% 55%",
  "58% 42% 38% 62% / 55% 60% 40% 45%",
  "63% 37% 54% 46% / 39% 55% 45% 61%",
  "37% 63% 46% 54% / 58% 42% 58% 42%",
  "50% 50% 36% 64% / 62% 38% 62% 38%",
];

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLS = 6;
const ROWS = 4;

const ISLANDS = (() => {
  const r = rng(20261204);
  const keys = Object.keys(PHOTOS) as PhotoKey[];
  // A shuffled "bag" with every photo equally often, so neighbours rarely show the same picture.
  const bag: PhotoKey[] = Array.from(
    { length: COLS * ROWS },
    (_, i) => keys[i % keys.length],
  );
  for (let i = bag.length - 1; i > 0; i--) {
    const k = Math.floor(r() * (i + 1));
    [bag[i], bag[k]] = [bag[k], bag[i]];
  }
  const out: {
    left: number;
    top: number;
    size: number;
    ratio: number;
    blob: string;
    photo: PhotoKey;
    zoom: number;
    x: number;
    y: number;
    dur: number;
    delay: number;
    rot: number;
    opacity: number;
    mobile: boolean;
  }[] = [];
  let n = 0;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const left = ((col + 0.15 + r() * 0.7) / COLS) * 100;
      const top = ((row + 0.15 + r() * 0.7) / ROWS) * 100;
      out.push({
        left,
        top,
        size: 4.5 + r() * 4.5, // vw
        ratio: 0.75 + r() * 0.5,
        blob: BLOBS[Math.floor(r() * BLOBS.length)],
        photo: bag[n],
        zoom: 200 + r() * 130,
        x: AREAS[bag[n]][0] + r() * (AREAS[bag[n]][1] - AREAS[bag[n]][0]),
        y: AREAS[bag[n]][2] + r() * (AREAS[bag[n]][3] - AREAS[bag[n]][2]),
        dur: 9 + r() * 9,
        delay: -r() * 14,
        rot: (r() - 0.5) * 8,
        opacity: 0.55 + r() * 0.3,
        mobile: r() < 0.35,
      });
      n++;
    }
  }
  return out;
})();

export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink"
      style={{ contain: "paint" }}
    >
      {/* the "sea" */}
      <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_15%_10%,rgba(30,50,100,0.45),transparent),radial-gradient(800px_600px_at_90%_85%,rgba(60,45,15,0.35),transparent)]" />

      {ISLANDS.map((it, i) => {
        return (
          <div
            key={i}
            className={`island absolute ${it.mobile ? "" : "max-sm:hidden"}`}
            style={{
              left: `${it.left}%`,
              top: `${it.top}%`,
              width: `max(54px, ${it.size}vw)`,
              aspectRatio: String(it.ratio),
              borderRadius: it.blob,
              backgroundImage: `url(${PHOTOS[it.photo]})`,
              backgroundSize: `${it.zoom}%`,
              backgroundPosition: `${it.x}% ${it.y}%`,
              opacity: it.opacity,
              ["--dur" as string]: `${it.dur}s`,
              ["--delay" as string]: `${it.delay}s`,
              ["--rot" as string]: `${it.rot}deg`,
            }}
          />
        );
      })}

      {/* keeps text readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/10 to-ink/55" />
    </div>
  );
}
