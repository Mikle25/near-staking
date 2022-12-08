import { Button } from '@lidofinance/lido-ui';
import React, { useCallback, useState } from 'react';
import {
  FormWrapper,
  Header,
  InfoPanel,
  Input,
  InputWrapper,
} from './FormStyles';
import type { FormProps } from './types';
import MaxButton from '../maxButton';
import TokenIcon from '../tokenIcon';
import stNear from '../../assets/icons/stNear.svg';
import useContractMethods from '../../hooks/useContractMethods';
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
import { ERRORS } from '../../utils';

const TYPE_UNSTAKE = {
  instant: 'Instant',
  delayed: 'Delayed',
};

export const FormUnstake: FormProps = () => {
  const { functionCall } = useContractMethods();
  const [typeUnstake, setTypeUnstake] = useState(TYPE_UNSTAKE.instant);
  const { connected, statsAccStakeUnstake, checkEpochSynchronized } =
    useAccount();
  const { validator, setValidator, isCheckedInvestor, setCheckedInvestor } =
    useSelector();
  const { investmentValidators } = useInvestments();

  const submit = useCallback(
    async ({ amount }: FormikValues) => {
      const checkEpoch = await checkEpochSynchronized(
        ERRORS.epochSynchronizedTrx,
      );
      if (typeUnstake === TYPE_UNSTAKE.instant || !checkEpoch) return;

      typeUnstake === TYPE_UNSTAKE.delayed && isCheckedInvestor
        ? await functionCall({
            methodName: 'delayed_withdraw_from_validator',
            value: amount,
            validatorId: validator.accountId,
          })
        : await functionCall({
            methodName: 'delayed_withdraw',
            value: amount,
            attDepos:
              statsAccStakeUnstake.storageStakingPrice
                .storageDelayedWithdrawalFundAccount,
          });

      handleReset();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [functionCall, typeUnstake, validator],
  );

  const balance = () => {
    if (typeUnstake === TYPE_UNSTAKE.delayed) {
      return isCheckedInvestor
        ? validator.balance
        : statsAccStakeUnstake.balanceStaked.totalToken;
    }

    return statsAccStakeUnstake.balanceStaked.totalToken;
  };

  const generalFund = () => {
    if (typeUnstake === TYPE_UNSTAKE.delayed) {
      return isCheckedInvestor
        ? statsAccStakeUnstake.managementFund.investmentStakedBalance
        : statsAccStakeUnstake.managementFund.stakedBalance;
    }
    return statsAccStakeUnstake.managementFund.unstakedBalance;
  };

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    setValues,
    handleReset,
    isValid,
  } = useInput({
    balance: balance(),
    fund: generalFund(),
    checked: !isCheckedInvestor,
    validator: validator.accountId,
    walletConnected: connected,
    onSubmit: submit,
    initialValues: {
      amount: '',
    },
  });

  const onMax = () => {
    setValues({
      amount: balance(),
    });
  };

  return (
    <>
      <Switch
        checked={typeUnstake}
        onChecked={setTypeUnstake}
        options={[TYPE_UNSTAKE.instant, TYPE_UNSTAKE.delayed]}
        style={{ marginTop: 0 }}
      />

      {typeUnstake === TYPE_UNSTAKE.instant ? (
        <Header>Instant Unstake</Header>
      ) : (
        <Header>Delayed Unstake</Header>
      )}

      <FormWrapper>
        <form onSubmit={handleSubmit}>
          {statsAccStakeUnstake?.isInvestor &&
            typeUnstake === TYPE_UNSTAKE.delayed &&
            !!investmentValidators.length && (
              <SelectCustom
                validators={investmentValidators}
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
            typeUnstake === TYPE_UNSTAKE.instant &&
            isValid &&
            !!values.amount ? (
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

        {typeUnstake === TYPE_UNSTAKE.delayed && (
          <InfoPanel>
            Your stake will take &#8776;4 days (8 epochs) to completely
            deactivate upon Unstaking.
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
