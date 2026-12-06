import type { MetadataRoute } from "next";

import { industries, services } from "@/lib/content";
import { site } from "@/lib/site";

// Rendered once at build time, as the static export requires.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    ...industries.map((industry) => industry.href),
    "/work",
    "/process",
    "/pricing",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
