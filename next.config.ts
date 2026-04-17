import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cirokebap",
  assetPrefix: "/cirokebap/",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
