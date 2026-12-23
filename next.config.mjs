/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/poyaMesGilan-website",
  trailingSlash: true,

  images: {
    unoptimized: true,
  },

  experimental: {
    agentUpgrade: "security",
  },

  allowedDevOrigins: ["*"],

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
