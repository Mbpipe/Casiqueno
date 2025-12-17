/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // For GitHub Pages deployment at username.github.io/Casiqueno
  basePath: '/Casiqueno',
  assetPrefix: '/Casiqueno/',
  trailingSlash: true,
}

module.exports = nextConfig

