import { Component } from '../../types';
import React from 'react';
import { IBalance } from '../../providers/wallet';

export type TFormStake = Component<
  'div',
  {
    connected: boolean;
    connect: React.ReactEventHandler;
    balance: IBalance<string>;
  }
>;

export type TFormUnstake = Component<
  'div',
  {
    connected: boolean;
    connect: React.ReactEventHandler;
    balance: string;
  }
>;

export type TFormInfo = Component<
  'div',
  {
    symbol: string;
    exchange: number;
  }
>;
