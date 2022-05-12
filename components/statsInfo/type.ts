import { Stats } from 'providers/stats';
import { Component } from 'types';

export type StatsInfoComponents = Component<
  'div',
  {
    stats: Stats;
  }
>;
