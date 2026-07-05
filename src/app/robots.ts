import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { createCanonicalUrl } from "@/lib/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: createCanonicalUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
