const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
];

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'drive.google.com',
        pathname: '/thumbnail',
        search: '?id=1QmKc1R3tqQj6dQCj1Wl5QzPb3tO3NDiDg2soOhnLEqc&sz=w800',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/about',
        has: [
          {
            type: 'query',
            key: 'tab',
            value: '(?<section>career|education|resume)',
          },
        ],
        destination: '/about/:section',
        permanent: true,
      },
      {
        source: '/projects/stuut',
        destination: '/about/career',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
