import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // These two were unfinished placeholders; the real content is elsewhere.
  async redirects() {
    return [
      { source: '/contact', destination: '/#contact', permanent: false },
      { source: '/projects', destination: '/my-projects', permanent: false },
    ];
  },
};

export default nextConfig;
