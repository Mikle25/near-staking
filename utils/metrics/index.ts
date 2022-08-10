import { METRICS_PREFIX } from 'config';
import { collectDefaultMetrics, Registry } from 'prom-client';
import { buildInfo } from './buildInfo';
import { chainInfo } from './chainInfo';
import { networkInfo } from './networkInfo';
import { requests } from './requests';
import { stats } from './stats';

const registry = new Registry();

if (process.env.NODE_ENV === 'production') {
  registry.registerMetric(buildInfo);
  registry.registerMetric(chainInfo);
  registry.registerMetric(networkInfo);
  registry.registerMetric(requests);
  registry.registerMetric(stats);

  collectDefaultMetrics({ prefix: METRICS_PREFIX, register: registry });
}

export { registry };
