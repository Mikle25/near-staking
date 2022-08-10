import { Gauge } from 'prom-client';
import { METRICS_PREFIX } from 'config';
import getConfig from 'next/config';

const { publicRuntimeConfig } = getConfig();
const { defaultNetwork, supportedNetworks } = publicRuntimeConfig;

export const networkInfo = new Gauge({
  name: METRICS_PREFIX + 'network_info',
  help: 'Default network and supported networks of the current build',
  labelNames: ['default_network', 'supported_networks'],
  registers: [],
});

networkInfo.labels({ default_network: defaultNetwork }).set(1);

if (typeof supportedNetworks === 'string') {
  supportedNetworks.split(',').forEach((network) => {
    networkInfo.labels({ supported_networks: network }).set(1);
  });
}
