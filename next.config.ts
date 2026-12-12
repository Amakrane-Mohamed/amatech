import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/apps/christmas-jigsaw/app-ads.txt", destination: "/app-ads.txt" }];
  },
};

export default nextConfig;
