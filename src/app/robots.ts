import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        ...(process.env.VERCEL_ENV === "preview" ? { disallow: "/" } : { allow: "/" }),
      },
    ],
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
  };
}

