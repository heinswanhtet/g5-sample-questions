import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-8ed831b18ca24d7eb6eb5a80b0f6cc8e.r2.dev",
      },
    ],
  },
}

export default nextConfig
