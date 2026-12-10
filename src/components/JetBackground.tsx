import Image from "next/image";

/**
 * Static page backdrop: a private jet in a dark hangar (black and white), fixed behind everything.
 * Nothing moves. The photo is already very dark, so only a faint veil is needed to keep text readable.
 */
export default function JetBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden bg-[#070707]">
      <Image
        src="/bg/jet-hangar.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={85}
        className="object-cover object-[50%_55%]"
      />
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}
