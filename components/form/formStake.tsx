import React, { useCallback } from 'react';
import { Button, Input } from '@lidofinance/lido-ui';
import { FormWrapper, Header, InfoPanel, InputWrapper } from './FormStyles';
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
import { FormikValues } from 'formik';
import SelectCustom from './SelectCustom';
import useSelector from '../../hooks/useSelector';
import { useInvestments } from '../../providers/investments';

export const FormStake: FormProps = () => {
  const { functionCall } = useContract();
  const { balanceNear, connected, statsAccStakeUnstake } = useAccount();
  const { allValidators } = useInvestments();
  const { isCheckedInvestor, validator, setValidator, setCheckedInvestor } =
    useSelector();

  const onSubmit = useCallback(
    async ({ amount }: FormikValues) => {
      isCheckedInvestor
        ? await functionCall({
            methodName: 'deposit_on_validator',
            value: amount,
            validatorId: validator.accountId,
          })
        : await functionCall({ methodName: 'deposit', value: amount });
    },
    [isCheckedInvestor, functionCall, validator],
  );

  const { values, errors, handleChange, handleSubmit, setValues } = useInput({
    balance: balanceNear,
    checked: !isCheckedInvestor,
    validator: validator.accountId,
    walletConnected: connected,
    onSubmit: onSubmit,
    initialValues: {
      amount: '',
    },
  });

  const onMax = () => {
    setValues({
      amount: balanceNear,
    });
  };

  return (
    <>
      <Header>Stake</Header>

      <FormWrapper>
        <form onSubmit={handleSubmit}>
          {statsAccStakeUnstake?.isInvestor && (
            <SelectCustom
              validators={allValidators}
              validator={validator}
              setValidator={setValidator}
              isChecked={isCheckedInvestor}
              setChecked={setCheckedInvestor}
            />
          )}

          <InputWrapper>
            <Input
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
          storagePrice={statsAccStakeUnstake?.storageStakingPrice}
          isAccountRegistered={statsAccStakeUnstake?.isAccRegistered}
          typeForm="stake"
        />

        {!statsAccStakeUnstake?.isAccRegistered && connected && (
          <InfoPanel>
            Storage account price {statsAccStakeUnstake.storageStakingPrice}
            {SymbolChain.NEAR}
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
