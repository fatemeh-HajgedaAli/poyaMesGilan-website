/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.54.7.167"],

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
