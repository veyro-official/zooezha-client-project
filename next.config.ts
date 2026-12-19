import type { NextConfig } from "next";
import { BASE_PATH } from "./app/site-config";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  basePath: BASE_PATH,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
