import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  // 82 is for the large cut-outs and page photos (PHOTO_QUALITY). Everything else stays at 75.
  images: { qualities: [75, 82] },
};

export default nextConfig;
