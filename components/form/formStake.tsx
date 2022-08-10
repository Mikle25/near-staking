import React, { useCallback } from 'react';
import { Button } from '@lidofinance/lido-ui';
import {
  CustomInput,
  FormWrapper,
  Header,
  InfoPanel,
  InputWrapper,
} from './FormStyles';
import MaxButton from '../maxButton';
import type { FormProps } from './types';
import { useInput } from '../../hooks';
import { SymbolChain } from '../../config/symbolChain';
import useContract from '../../hooks/useContract';
import TokenIcon from '../tokenIcon';
import Near from '../../assets/icons/near.svg';
import WalletConnect from '../walletConnect';
import FormInfo from './formInfo';
import { useAccount } from '../../providers/account';

export const FormStake: FormProps = (props) => {
  const { connected, balance } = props;
  const { stake } = useContract();
  const { isAccountRegistered, storageStakingPrice } = useAccount();

  const onSubmit = useCallback(
    async ({ amount }) => {
      if (isAccountRegistered) {
        await stake(amount);
      } else {
        await stake(String(Number(amount) - Number(storageStakingPrice)));
      }
    },
    [isAccountRegistered, stake, storageStakingPrice],
  );

  const { values, errors, handleChange, handleSubmit, setValues } = useInput({
    balance,
    walletConnected: connected,
    onSubmit: onSubmit,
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
      <Header>Stake</Header>
      <FormWrapper>
        <form onSubmit={handleSubmit}>
          <InputWrapper>
            <CustomInput
              name="amount"
              fullwidth
              placeholder="0"
              leftDecorator={<TokenIcon icon={Near} alt={'token'} />}
              rightDecorator={<MaxButton onClick={onMax} />}
              value={values.amount}
              onChange={handleChange}
              label="Token amount"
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
          amount={values.amount}
          symbol={SymbolChain.EX_NEAR}
          typeForm="stake"
        />

        {!isAccountRegistered && (
          <InfoPanel>
            Storage account price {storageStakingPrice} {SymbolChain.NEAR}
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
