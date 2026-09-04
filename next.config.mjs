/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/home',
        destination: '/api/home',
      },
    ];
  },
};

export default nextConfig;
