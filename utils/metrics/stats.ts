import { Gauge } from 'prom-client';
import { METRICS_PREFIX } from 'config';

export const stats = new Gauge({
  name: METRICS_PREFIX + 'stats',
  help: 'Stats last updated ts',
  labelNames: ['updatedAt'],
  registers: [],
});
