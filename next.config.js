const nextConfig = {
  reactStrictMode: false,

  typedRoutes: false,

  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  experimental: {
    serverActions: {
      allowedOrigins: [],
    },
    serverMinification: false,
  },
};

module.exports = nextConfig;
