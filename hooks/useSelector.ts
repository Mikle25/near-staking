import { useState } from 'react';
import { Validators } from '../providers/investments';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const UseSelector = () => {
  const [isCheckedInvestor, setCheckedInvestor] = useState<boolean>(false);
  const [validator, setValidator] = useState<Validators>({
    accountId: '',
    balance: '',
  });

  return {
    validator,
    isCheckedInvestor,
    setValidator,
    setCheckedInvestor,
  };
};

export default UseSelector;
