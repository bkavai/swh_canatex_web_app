import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: false, // important for Amplify routing
  eslint: {
    ignoreDuringBuilds: true, // optional: avoids build fails due to eslint
  },
  typescript: {
    ignoreBuildErrors: false, // set true if you want builds to succeed even with TS errors
  },
  output: "export",
};

export default nextConfig;
