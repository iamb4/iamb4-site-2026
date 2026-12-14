import type { NextConfig } from "next";
import { allowIndexing } from "./lib/indexing";

const nextConfig: NextConfig = {
  images: {
    // Project images are mostly UI screenshots; 90 keeps small text crisp.
    qualities: [90],
  },
  async headers() {
    if (allowIndexing()) return [];
    // Keep pages and images out of search results (see lib/indexing.ts).
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
