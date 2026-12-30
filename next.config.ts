import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/renewal", destination: "/", permanent: true },
      { source: "/renewal/:path*", destination: "/:path*", permanent: true },
      { source: "/lifting", destination: "/menu?category=lifting", permanent: false },
      { source: "/hair-removal", destination: "/menu?category=hair", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.anseong365.com" },
      {
        protocol: "https",
        hostname: "blogfiles.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "postfiles.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "mblogthumb-phinf.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "phinf.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "ssl.pstatic.net",
      },
    ],
  },
};

export default nextConfig;
