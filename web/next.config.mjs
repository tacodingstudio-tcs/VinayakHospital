/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600], minimumCacheTTL: 31536000 },
  poweredByHeader: false,
  experimental: { optimizeCss: true }, // inlines the CSS needed for the first screen
};

export default nextConfig;
