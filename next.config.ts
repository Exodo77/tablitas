import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Opciones principales
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
    ],
  },

  // ✅ Si querías permitir orígenes específicos durante desarrollo
  // usá rewrites en lugar de devServer (solo si lo necesitás)
  async rewrites() {
    return [];
  },
};

export default nextConfig;
