import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  typedRoutes: true,
  reactCompiler: true,
  allowedDevOrigins: ['192.168.1.*'],
  images: {
    unoptimized: true,
    qualities: [75, 80],
    remotePatterns: [
      { protocol: 'https', hostname: 'i.scdn.co', pathname: '/image/**' },
      { protocol: 'https', hostname: 'cdn.cloudflare.steamstatic.com', pathname: '/steam/**' },
      { protocol: 'https', hostname: 'is*.mzstatic.com', pathname: '/**' },
      { protocol: 'https', hostname: 'music.onswix.me', pathname: '/image/**' },
      { protocol: 'https', hostname: '*.dzcdn.net', pathname: '/images/**' },
    ],
  },
};

export default nextConfig;
