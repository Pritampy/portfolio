import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["decrease-mothproof-gumming.ngrok-free.dev"],
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
