import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/app-ads.txt", destination: "/apps/christmas-jigsaw/app-ads.txt" }];
  },
};

export default nextConfig;
