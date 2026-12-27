import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so export the site to `out/`.
  // Cache Components and Partial Prefetching don't support static exports.
  output: "export",
  trailingSlash: true,
  // Set by the deploy workflow: "/property.fun" on github.io, "" on a custom domain.
  basePath: process.env.PAGES_BASE_PATH || "",
  images: { unoptimized: true },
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
