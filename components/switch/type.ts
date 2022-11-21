import { Component } from '../../types';

export type TSwitch = Component<
  'section',
  {
    checked: string;
    onChecked: (arg: string) => void;
    options: string[];
  }
>;
