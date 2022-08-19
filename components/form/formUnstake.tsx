import { Button, Input } from '@lidofinance/lido-ui';
import React, { useCallback, useState } from 'react';
import { FormWrapper, Header, InfoPanel, InputWrapper } from './FormStyles';
import type { FormProps } from './types';
import MaxButton from '../maxButton';
import TokenIcon from '../tokenIcon';
import stNear from '../../assets/icons/stNear.svg';
import useContract from '../../hooks/useContract';
import { useInput } from '../../hooks';
import WalletConnect from '../walletConnect';
import { SymbolChain } from '../../config/symbolChain';
import FormInfo from './formInfo';
import Switch from '../switch';
import { useAccount } from '../../providers/account';

export const FormUnstake: FormProps = (props) => {
  const { connected, balance } = props;
  const { instantWithdraw } = useContract();
  const [isChecked, setChecked] = useState('INSTANT');
  const { isAccountRegistered, storageStakingPrice } = useAccount();

  const submit = useCallback(
    async ({ amount }) => {
      switch (isChecked) {
        case 'INSTANT':
          await instantWithdraw(amount);
          break;
        case 'DELAY':
          console.log('Delay');
          break;
        default:
      }
    },
    [instantWithdraw, isChecked],
  );

  const { values, errors, handleChange, handleSubmit, setValues } = useInput({
    balance,
    walletConnected: connected,
    onSubmit: submit,
    initialValues: {
      amount: '',
    },
  });

  const onMax = () => {
    setValues({
      amount: balance,
    });
  };

  return (
    <>
      <Switch
        checked={isChecked}
        onChecked={setChecked}
        options={['INSTANT', 'DELAY']}
        style={{ marginTop: 0 }}
      />

      {isChecked === 'INSTANT' ? (
        <Header>Instant Unstake</Header>
      ) : (
        <Header>Delay Unstake</Header>
      )}

      <FormWrapper>
        <form onSubmit={handleSubmit}>
          <InputWrapper>
            <Input
              name="amount"
              fullwidth
              rightDecorator={<MaxButton onClick={onMax} />}
              leftDecorator={<TokenIcon icon={stNear} alt={'token'} />}
              value={values.amount}
              onChange={handleChange}
              label="Token amount"
              placeholder="0"
              error={errors.amount}
            />
          </InputWrapper>

          {connected ? (
            <Button fullwidth type="submit">
              Submit
            </Button>
          ) : (
            <WalletConnect fullwidth />
          )}
        </form>

        <FormInfo
          symbol={SymbolChain.NEAR}
          amount={values.amount}
          typeForm="unstake"
        />

        {isAccountRegistered && (
          <InfoPanel>
            If you withdraw the entire amount, you will be refunded the amount
            for account storage {storageStakingPrice} {SymbolChain.NEAR}
          </InfoPanel>
        )}

        {isChecked === 'DELAY' && (
          <InfoPanel>
            Your stake will take &#8776;4 days (8 epochs) to completely
            deactivate upon Unstaking.
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
