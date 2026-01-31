import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // CRITICAL for WebGL: React StrictMode causes double rendering which breaks WebGL contexts
  reactStrictMode: false,
};

export default nextConfig;
