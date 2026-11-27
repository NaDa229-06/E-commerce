import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Allow next/image to load pictures from the Route API
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ecommerce.routemisr.com" }],
  },
};

export default nextConfig;
