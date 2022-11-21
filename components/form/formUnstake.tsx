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
import { FormikValues } from 'formik';
import SelectCustom from './SelectCustom';
import useSelector from '../../hooks/useSelector';
import { useInvestments } from '../../providers/investments';
import InstantUnstakeModal from './instantUnstakeModal';

export const FormUnstake: FormProps = () => {
  const { functionCall } = useContract();
  const [typeUnstake, setTypeUnstake] = useState('INSTANT');
  const { connected, statsAccStakeUnstake, isInvestor } = useAccount();
  const { validator, setValidator, isCheckedInvestor, setCheckedInvestor } =
    useSelector();
  const { isInvestmentsBalance } = useInvestments();

  const submit = useCallback(
    async ({ amount }: FormikValues) => {
      typeUnstake === 'DELAY' && !isCheckedInvestor
        ? await functionCall({
            methodName: 'delayed_withdraw_from_validator',
            value: amount,
            validatorId: validator,
          })
        : await functionCall({
            methodName: 'delayed_withdraw',
            value: amount,
          });

      handleReset();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [functionCall, typeUnstake, validator],
  );

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    setValues,
    handleReset,
    isValid,
  } = useInput({
    balance: statsAccStakeUnstake.balanceStaked.token,
    checked: isCheckedInvestor,
    validator,
    walletConnected: connected,
    onSubmit: submit,
    initialValues: {
      amount: '',
    },
  });

  const onMax = () => {
    setValues({
      amount: statsAccStakeUnstake.balanceStaked.token,
    });
  };

  return (
    <>
      <Switch
        checked={typeUnstake}
        onChecked={setTypeUnstake}
        options={['INSTANT', 'DELAY']}
        style={{ marginTop: 0 }}
      />

      {typeUnstake === 'INSTANT' ? (
        <Header>Instant Unstake</Header>
      ) : (
        <Header>Delay Unstake</Header>
      )}

      <FormWrapper>
        <form onSubmit={handleSubmit}>
          {isInvestor &&
            typeUnstake === 'DELAY' &&
            !!isInvestmentsBalance.length && (
              <SelectCustom
                validators={isInvestmentsBalance}
                setValidator={setValidator}
                isChecked={isCheckedInvestor}
                setChecked={setCheckedInvestor}
                validator={validator}
              />
            )}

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
            typeUnstake === 'INSTANT' && isValid && !!values.amount ? (
              <InstantUnstakeModal
                amount={values.amount}
                handleReset={handleReset}
              />
            ) : (
              <Button fullwidth type="submit">
                Submit
              </Button>
            )
          ) : (
            <WalletConnect fullwidth />
          )}
        </form>

        <FormInfo
          symbol={SymbolChain.NEAR}
          amount={values.amount}
          typeForm="unstake"
        />

        {statsAccStakeUnstake.isAccRegistered && (
          <InfoPanel>
            If you withdraw the entire amount, you will be refunded the amount
            for account storage {statsAccStakeUnstake.storageStakingPrice}{' '}
            {SymbolChain.NEAR}
          </InfoPanel>
        )}

        {typeUnstake === 'DELAY' && (
          <InfoPanel>
            Your stake will take &#8776;4 days (8 epochs) to completely
            deactivate upon Unstaking.
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
