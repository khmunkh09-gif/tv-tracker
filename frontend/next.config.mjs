/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  output: 'standalone',
  typescript: {
    // TypeScript compilation is handled separately via `npx tsc --noEmit`
    // This avoids duplicate type-checking during next build
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
