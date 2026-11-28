import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Fonts and brand images used to draw link previews, plus listing photos.
  outputFileTracingIncludes: {
    '/**': ['./src/og/**/*'],
    '/stays/**': ['./public/assets/**/*'],
  },
};

export default nextConfig;
