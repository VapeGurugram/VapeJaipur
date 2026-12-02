/** @type {import('next').NextConfig} */
const nextConfig = {
  // Images are pre-converted to WebP in /public, so no hosted image optimizer (Vercel Image Optimization) is used.
  images: { unoptimized: true },
};

export default nextConfig;
