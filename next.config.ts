import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   reactCompiler: false,
// };

// export default nextConfig;

const nextConfig: NextConfig = {
  experimental: {
    reactCompiler: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/gcrrtxwk5/**",
      },
    ],
  },
};

export default nextConfig;
