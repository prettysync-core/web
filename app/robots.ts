import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Rendered once at build time, as the static export requires.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
