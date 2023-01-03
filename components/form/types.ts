import { Validators } from '../../providers/investments';
import { Component } from '../../types';

export type FormProps = Component<
  'div',
  {
    connected: boolean;
    typeForm: string;
    balance?: string;
  }
>;

export type FormInfoProps = Component<
  'div',
  {
    symbol: string;
    amount: string;
    typeForm: string;
    storagePrice?: number;
    isAccountRegistered?: boolean;
    typeUnstake?: string;
    balance?: string;
    accStoragePrice?: string;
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
