import type { NextConfig } from "next";

/**
 * Static export for the GitHub Pages project site:
 * https://izumi-xprime.github.io/Darnish_Sivaraj/
 */
const nextConfig: NextConfig = {
  output: "export",
  // This repository is published below /Darnish_Sivaraj, not at the domain root.
  basePath: "/Darnish_Sivaraj",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
