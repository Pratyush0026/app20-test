/** @type {import('next').NextConfig} */
const nextConfig: import("next").NextConfig = {
  images: {
    unoptimized: true, // Required for Next.js Image component to work with static export
  },
};

module.exports = nextConfig;
