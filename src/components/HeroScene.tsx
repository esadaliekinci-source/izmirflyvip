import dynamic from "next/dynamic";

const HeroCar = dynamic(() => import("./HeroCar"));

/** Decorative hero background: glow, skyline, a gently floating car on a moving road. Pure CSS/SVG. */
export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(1100px_560px_at_78%_8%,rgba(212,175,90,0.20),transparent_62%),radial-gradient(900px_520px_at_8%_95%,rgba(150,150,160,0.10),transparent_62%)]" />


      <div className="absolute inset-x-0 bottom-40 top-24 flex items-end justify-end overflow-hidden lg:left-auto lg:w-[54%]">
        <div className="flex w-full justify-end opacity-35 sm:opacity-70 lg:opacity-100">
          <HeroCar />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/40 to-transparent" />
    </div>
  );
}
