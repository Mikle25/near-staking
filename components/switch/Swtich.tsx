import React from 'react';
import { Component } from 'types';
import { SwitchWrapper, Handle, Label } from './SwitchStyle';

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
