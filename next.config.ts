import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages. `next build` writes the site to out/.
  output: "export",
  images: { unoptimized: true },
  // GitHub Pages serves this repo at /web. The deploy workflow passes the
  // right value (empty once a custom domain is set), so local builds stay at /.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  // Hide the Next.js badge that shows in the corner during development.
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
