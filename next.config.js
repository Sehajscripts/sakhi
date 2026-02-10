/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standard Next.js output for Vercel (no static export/basePath overrides)
  images: {
    unoptimized: true,
    domains: ['images.unsplash.com', 'picsum.photos'],
  },
}

module.exports = nextConfig
