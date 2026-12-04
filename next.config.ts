import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site to ./out for Cloudflare Workers Static Assets.
  output: "export",
};

export default nextConfig;
