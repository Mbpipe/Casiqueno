/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: process.env.NODE_ENV === 'production' ? '/Labs/Casiqueno' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/Labs/Casiqueno/' : '',
  trailingSlash: true,
}

module.exports = nextConfig

