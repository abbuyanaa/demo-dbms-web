const path = require('path');
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});
const { API_URL, isDev } = require('@/config');

module.exports = withBundleAnalyzer({
  // redirect api path to server
  // async rewrites() {
  //   return [
  //     {
  //       source: "/api/:path*",
  //       destination: `${API_URL}/:path*`,
  //     },
  //   ];
  // },
  // env: {
  //   // To add environment variables to the JavaScript bundle
  // },
  distDir: isDev ? '.next' : 'build', // null - .next
  compress: true,
  webpack(config) {
    config.devtool = isDev;
    config.resolve.alias['@'] = path.join(__dirname); // 프로젝트 루트로 별칭 설정
    if (isDev) config.resolve.alias.inferno = 'inferno/dist/index.dev.esm.js';
    return {
      ...config,
      mode: isDev ? 'development' : 'production',
      // devtool: isDev ? 'eval-source-map' : false,
      // devtool: isDev ? 'inline-source-map' : 'hidden-source-map',
      // plugins: [
      //   ...config.plugins,
      // ],
    };
  },
  reactStrictMode: false,
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  sassOptions: {
    includePaths: [path.join(__dirname, 'style')], // style 폴더 경로 설정
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb', // (DragDropImageUploader) 크기가 5MB를 초과 해결
    },
  },
});
