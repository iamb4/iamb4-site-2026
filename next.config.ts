import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Project images are mostly UI screenshots; 90 keeps small text crisp.
    qualities: [90],
  },
};

export default nextConfig;
