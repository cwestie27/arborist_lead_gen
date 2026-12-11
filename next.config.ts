import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16+ has instrumentation enabled by default
  async redirects() {
    return [
      {
        // Never existed as a page; was only linked from the cedar calculator.
        source: "/pine-tree-value-calculator",
        destination: "/calculator",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
