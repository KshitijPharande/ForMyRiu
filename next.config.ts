import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.pauwee.com',
      },
      {
        protocol: 'https',
        hostname: 'science.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'assets.science.nasa.gov',
      },
    ],
  },
};

export default nextConfig;
