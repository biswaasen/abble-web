const api = process.env.ABBLE_API || 'https://abble.abbleapp.workers.dev';

const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: '/waitlist', destination: '/#install', permanent: false },
      { source: '/download', destination: '/#install', permanent: false },
      { source: '/post', destination: '/refund#x', permanent: false },
      { source: '/buy', destination: `${api}/buy`, permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
