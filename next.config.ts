import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  // Best for deploying to a domain root (e.g. https://nexops-iq-main.vercel.app/)
  // If your platform serves the app under a sub-path, set this to that sub-path.
  basePath: "",
  images: {
    unoptimized: true,
  },
};


export default nextConfig;
