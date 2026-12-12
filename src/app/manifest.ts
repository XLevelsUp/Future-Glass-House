import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

// Served at /manifest.webmanifest — lets phones "Add to Home Screen" with the right name, icon and colours.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "FGH",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#edf6fa",
    theme_color: "#1b3d59",
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}
