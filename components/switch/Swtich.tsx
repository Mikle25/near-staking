import React from 'react';
import { Component } from 'types';
import { SwitchWrapper, Handle, Label } from './SwitchStyle';

export type TSwitch = Component<
  'section',
  {
    checked: string;
    onChecked: (arg: string) => void;
    options: string[];
  }
>;

const Switch: TSwitch = ({ checked, onChecked, options, ...rest }) => (
  <SwitchWrapper {...rest}>
    <Handle checked={options.indexOf(checked)} />

    {options.map((option) => (
      <Label
        checked={option === checked}
        key={option}
        onClick={() => onChecked(option)}
      >
        {option}
      </Label>
    ))}
  </SwitchWrapper>
);

export default Switch;
