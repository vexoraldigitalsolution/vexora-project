import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages / static-friendly default; update in Phase 11 if using OpenNext SSR
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
