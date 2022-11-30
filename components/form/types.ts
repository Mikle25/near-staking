import { Validators } from '../../providers/investments';
import { Component } from '../../types';

export type FormProps = Component<
  'div',
  {
    connected: boolean;
    balance?: string;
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

export type CustomSelectProps = Component<
  'div',
  {
    validators: Validators[];
    setValidator: (props: Validators) => void;
    isChecked: boolean;
    setChecked: (val: boolean) => void;
    validator: Validators;
  }
>;
