/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The home page is the static file public/landing.html. beforeFiles is needed
  // so it takes precedence over src/pages/index.tsx.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/landing.html' }],
    }
  },
}

module.exports = nextConfig
