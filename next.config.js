/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    // GitHub Pages can't resize on request; the loader picks from pre-built widths.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [480, 828, 1280, 1920],
    imageSizes: [320],
  },
  trailingSlash: true,
};

module.exports = nextConfig;
