import React from 'react';
import { SwitchWrapper, Handle, Label } from './SwitchStyle';
import { Component } from 'types';

export type TSwitch = Component<
  'section',
  {
    checked: boolean;
    onClick: () => void;
    checkedLabel: string;
    uncheckedLabel: string;
  }
>;

const Switch: TSwitch = ({
  checked,
  onClick,
  checkedLabel,
  uncheckedLabel,
  ...rest
}) => (
  <SwitchWrapper onClick={onClick} {...rest}>
    <Handle checked={checked} />
    <Label checked={checked}>{checkedLabel}</Label>
    <Label checked={!checked}>{uncheckedLabel}</Label>
  </SwitchWrapper>
);

export default Switch;
