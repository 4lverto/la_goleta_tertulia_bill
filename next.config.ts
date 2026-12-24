import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Web estática (Cloudflare Pages): `next build` genera la carpeta `out/`.
  output: "export",
  allowedDevOrigins: ['192.168.1.150'],
  // El optimizador de imágenes necesita servidor.
  images: { unoptimized: true },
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
