import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  webpack(config, { isServer, dev, webpack }) {
    // Keep the same client module ID range as the separately deployed print app.
    // Webpack otherwise expands the range as the template catalogue grows.
    if (!isServer && !dev) {
      config.optimization.moduleIds = false;
      config.plugins.push(new webpack.ids.DeterministicModuleIdsPlugin({
        maxLength: 4,
        fixedLength: true,
      }));
    }
    return config;
  },
  images: {
    // Images served from local Docker volume /api/uploads or external URLs
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
