/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ESLint runs in CI separately; skip during Vercel build to avoid
    // blocking deploys on warnings (alt-text, unused-vars, etc.)
    ignoreDuringBuilds: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts'],
  },
};

module.exports = nextConfig;
