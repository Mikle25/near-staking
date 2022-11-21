import React from 'react';
import { SwitchWrapper, Handle, Label } from './SwitchStyle';
import { TSwitch } from './type';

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

Switch.displayName = 'Switch';

export default Switch;
