import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Rendered once at build time, as the static export requires.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/capabilities", "/contact", "/privacy", "/terms"];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
