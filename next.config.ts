import type { NextConfig } from "next";
import { IMAGE_WIDTHS } from "./lib/generated/images";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Images are pre-rendered by scripts/optimize-images.mjs into public/img and
    // served as static files: no request goes through an on-demand optimizer.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Only the pre-rendered widths may appear in a srcset.
    imageSizes: [IMAGE_WIDTHS[0]],
    deviceSizes: IMAGE_WIDTHS.slice(1),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // File names carry a content hash, so they can be cached for good.
      { source: "/img/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default nextConfig;
