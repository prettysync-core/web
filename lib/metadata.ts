import type { Metadata } from "next";

import { site } from "./site";

/**
 * Metadata for an inner page. Next.js replaces nested objects such as
 * openGraph instead of merging them, so each page passes the full set.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      locale: "en_GB",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
