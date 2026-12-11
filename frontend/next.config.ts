import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The AI callback page was retired; send old links to the contact section.
  async redirects() {
    return [{ source: "/ai-call", destination: "/contact", permanent: true }];
  },
};

export default nextConfig;
