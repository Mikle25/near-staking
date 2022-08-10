import { Component } from '../../types';
import React from 'react';

export type FormProps = Component<
  'div',
  {
    connected: boolean;
    connect: React.ReactEventHandler;
    balance: string;
  }
>;

export type FormInfoProps = Component<
  'div',
  {
    symbol: string;
    amount: number;
    typeForm: 'stake' | 'unstake';
  }
>;
