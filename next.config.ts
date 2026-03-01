import type { NextConfig } from "next";

// @ts-expect-error next-pwa typings are sometimes imperfect with next 15
import withPWA from "next-pwa";

const pwaConfig = withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
  buildExcludes: [/middleware-manifest\.json$/],
});

const nextConfig: NextConfig = {
  turbopack: {}, // disable turbopack to run webpack plugins smoothly
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default pwaConfig(nextConfig);
