import Image from "next/image";
import { siteConfig } from "@/lib/config";

/** Brand logo (public/logo.png, transparent background). Height is set by the caller via className. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt={siteConfig.brand}
      width={532}
      height={167}
      priority
      className={`h-11 w-auto select-none sm:h-12 ${className}`}
    />
  );
}
