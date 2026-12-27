import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  typescript: {
    // Type errors must fail the build in CI/production.
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
