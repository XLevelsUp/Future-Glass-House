import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

// Served at /sitemap.xml. The site is a single page, so it lists the home page.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteConfig.url}/opengraph-image`],
    },
  ];
}
