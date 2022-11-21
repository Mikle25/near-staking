import { FC, useCallback, useState } from 'react';
import Switch from '../switch';
import Wallet from '../wallet';
import { Block } from '@lidofinance/lido-ui';
import { FormStake, FormUnstake } from '../form';
import { useAccount } from '../../providers/account';

const WrapperForm: FC = () => {
  const { connected } = useAccount();
  const [isChecked, setChecked] = useState('STAKE');

  const handleChange = useCallback((item: string) => {
    setChecked(item);
  }, []);

  return (
    <>
      <Switch
        checked={isChecked}
        onChecked={handleChange}
        options={['STAKE', 'UNSTAKE']}
      />

      <Wallet switch={isChecked} />

      <Block>
        {isChecked === 'STAKE' ? (
          <FormStake
            connected={connected}
            // connect={connectWallet}
            // balance={balanceNear}
          />
        ) : (
          <FormUnstake
            connected={connected}
            // connect={connectWallet}
            // balance={balanceStaked.token}
          />
        )}
      </Block>
    </>
  );
};

export default WrapperForm;
