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
    amount: string;
    typeForm: 'stake' | 'unstake';
    storagePrice?: string;
    isAccountRegistered?: boolean;
  }
>;
