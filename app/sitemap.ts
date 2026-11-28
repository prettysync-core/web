import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Rendered once at build time, as the static export requires.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
