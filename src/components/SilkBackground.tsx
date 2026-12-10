import Image from "next/image";

/**
 * Static page backdrop: dark teal silk photo, fixed behind everything. Nothing moves, so it costs almost nothing to scroll.
 * A light dark veil keeps text readable over the bright folds on the right.
 */
export default function SilkBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden bg-[#031417]">
      <Image
        src="/bg/silk-teal.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        quality={80}
        className="object-cover object-[68%_50%]"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
    </div>
  );
}
