/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // This old portfolio is replaced by dhatrii.me. A permanent redirect sends
  // visitors, Google and AI tools to the current site, so they stop quoting the
  // old student profile and its out-of-date phone number.
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://www.dhatrii.me/about',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
