import { useState } from 'react';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const UseSelector = () => {
  const [validator, setValidator] = useState<string>('');
  const [isCheckedInvestor, setCheckedInvestor] = useState<boolean>(true);
  // const [validatorWithBalance, setValidatorWithBalance] = useState();

  return {
    validator,
    isCheckedInvestor,
    setValidator,
    setCheckedInvestor,
  };
};

export default UseSelector;
