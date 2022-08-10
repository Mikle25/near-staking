import { Histogram } from 'prom-client';
import { METRICS_PREFIX } from 'config';

export const requests = new Histogram({
  name: METRICS_PREFIX + 'requests',
  help: 'Requests stats',
  labelNames: ['server', 'network'],
  buckets: [0.1, 0.2, 0.3, 0.6, 1, 1.5, 2, 5],
  registers: [],
});
