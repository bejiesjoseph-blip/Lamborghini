import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site to ./out for Cloudflare Workers Static Assets.
  output: "export",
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
