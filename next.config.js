const basePath = process.env.BASE_PATH || '';
const contractId = process.env.CONTRACT_NAME;
const apiStats = process.env.API_STATS;
const networkChain = process.env.NETWORK_CHAIN;

// const defaultChain = process.env.DEFAULT_CHAIN;
// const supportedChains = process.env.SUPPORTED_CHAINS;

// const cspTrustedHosts = process.env.CSP_TRUSTED_HOSTS;
// const cspReportOnly = process.env.CSP_REPORT_ONLY;
// const cspReportUri = process.env.CSP_REPORT_URI;

module.exports = {
  basePath,
  experimental: {
    styledComponents: true,
  },
  // WARNING: Vulnerability fix, don't remove until default Next.js image loader is patched
  images: {
    loader: 'custom',
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack', 'url-loader'],
    });

    return config;
  },
  async headers() {
    return [
      {
        // required for gnosis save apps
        source: '/manifest.json',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
    ];
  },
  serverRuntimeConfig: {
    basePath,
    apiStats,
    // cspTrustedHosts,
    // cspReportOnly,
    // cspReportUri,
  },
  publicRuntimeConfig: {
    networkChain,
    // defaultChain,
    // supportedChains,
    contractId,
  },
};
