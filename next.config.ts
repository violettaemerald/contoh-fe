import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/buku/:path*",
        destination: "https://be-perpustakaan-production-6784.up.railway.app/:path*",
      },
    ];
  },
};

export default nextConfig;