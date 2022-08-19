import { METRICS_PREFIX } from 'config';
import { collectDefaultMetrics, Registry } from 'prom-client';
import { buildInfo } from './buildInfo';
import { requests } from './requests';
import { stats } from './stats';

const registry = new Registry();

if (process.env.NODE_ENV === 'production') {
  registry.registerMetric(buildInfo);
  registry.registerMetric(requests);
  registry.registerMetric(stats);

  collectDefaultMetrics({ prefix: METRICS_PREFIX, register: registry });
}

export { registry };
