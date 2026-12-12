import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

// Served at /robots.txt. The whole site is public.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
