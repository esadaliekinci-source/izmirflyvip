import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brand,
    short_name: "İzmir Fly VIP",
    description:
      "Private VIP transfers to and from Izmir Adnan Menderes Airport. Fixed, clear prices and easy online booking.",
    start_url: "/",
    display: "standalone",
    background_color: "#060A14",
    theme_color: "#060A14",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
