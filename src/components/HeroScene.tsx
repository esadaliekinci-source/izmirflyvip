// Imported directly (not lazy-loaded) so the hero image is in the first render, not a later chunk.
import HeroCar from "./HeroCar";

/** Decorative hero background: glow, skyline, a gently floating car on a moving road. Pure CSS/SVG. */
export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >

      <div className="absolute inset-x-0 bottom-40 top-24 flex items-end justify-end overflow-hidden lg:left-auto lg:w-[54%]">
        <div className="flex w-full justify-end opacity-35 sm:opacity-70 lg:opacity-100">
          <HeroCar />
        </div>
      </div>

    </div>
  );
}
