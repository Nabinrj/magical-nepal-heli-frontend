import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "magical.nepalheliservices.com",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
