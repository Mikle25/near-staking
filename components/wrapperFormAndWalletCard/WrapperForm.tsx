import { FC, useCallback, useState } from 'react';
import Switch from '../switch';
import Wallet from '../wallet';
import { Block } from '@lidofinance/lido-ui';
import { FormStake, FormUnstake } from '../form';
import { useAccount } from '../../providers/account';

const SWITCH = {
  stake: 'stake',
  unstake: 'unstake',
};

const WrapperForm: FC = () => {
  const { connected } = useAccount();
  const [isChecked, setChecked] = useState(SWITCH.stake);

  const handleChange = useCallback((item: string) => {
    setChecked(item);
  }, []);

  return (
    <>
      <Switch
        checked={isChecked}
        onChecked={handleChange}
        options={[SWITCH.stake, SWITCH.unstake]}
      />

      <Wallet switch={isChecked} />

      <Block>
        {isChecked === SWITCH.stake ? (
          <FormStake connected={connected} typeForm={isChecked} />
        ) : (
          <FormUnstake connected={connected} typeForm={isChecked} />
        )}
      </Block>
    </>
  );
};

export default WrapperForm;
