import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root (there is another package-lock.json higher up on this machine)
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
