import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // One 404 for URLs that match no route (the app has a root layout per site): app/global-not-found.tsx
  experimental: { globalNotFound: true },
};

export default nextConfig;
