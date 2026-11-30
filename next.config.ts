import type { NextConfig } from "next";

// Frontend-only site. All images are served from /public (no remote URLs).
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // Lets a local test build use a separate folder so it doesn't break a running `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
