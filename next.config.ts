import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (repo `IZUMI-Xprime.github.io`, served at the
 * domain root). API routes are intentionally gone — the site is fully static.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
