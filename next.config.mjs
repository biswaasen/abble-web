const HOME = ['waitlist', 'download', 'buy', 'pricing', 'teams', 'free'];
const GONE = ['wispr-flow', 'superwhisper', 'voiceink', 'macwhisper', 'aqua-voice', 'apple-dictation'];

const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      ...HOME.map((page) => ({ source: `/${page}`, destination: '/', permanent: false })),
      ...GONE.map((slug) => ({ source: `/vs/${slug}`, destination: '/blog', permanent: false })),
      { source: '/vs', destination: '/blog', permanent: false },
      { source: '/refund', destination: '/terms#bought', permanent: false },
      { source: '/post', destination: '/terms#bought', permanent: false },
      { source: '/thanks', destination: '/support', permanent: false },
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
      { source: '/install.sh', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

export default nextConfig;
