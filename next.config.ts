import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The container image carries only what the server needs.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  // No other site may show these pages in a frame and trick a logged-in visitor into clicking.
  headers: () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        // For browsers older than `frame-ancestors`.
        { key: "X-Frame-Options", value: "DENY" },
      ],
    },
  ],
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
