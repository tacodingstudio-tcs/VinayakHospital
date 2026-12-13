/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600], minimumCacheTTL: 31536000 },
  poweredByHeader: false,
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined, // self-hosted package (see the published folder)
  // One public address: the bare domain goes to www.
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "vinayakhospitalkodinar.com" }], destination: "https://www.vinayakhospitalkodinar.com/:path*", permanent: true }];
  },
  experimental: { optimizeCss: true }, // inlines the CSS needed for the first screen
};

export default nextConfig;
