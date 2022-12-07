import { Component } from '../../types';

export type IFormatToken = Component<
  'span',
  {
    symbol: string;
    balance: string | number;
  }
>;
