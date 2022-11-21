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

type Validator = { account_id: string; balance: string };

export type CustomSelectProps = Component<
  'div',
  {
    validators: Validators[] | Validator[];
    setValidator: (value: string) => void;
    // setValidator: (props: Validator) => void;
    isChecked: boolean;
    setChecked: (val: boolean) => void;
    validator?: string | null | undefined;
    // validator?: Validator;
  }
>;
