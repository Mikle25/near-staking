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
import SelectCustom from './SelectCustom';
import useSelector from '../../hooks/useSelector';
import { useInvestments } from '../../providers/investments';
import { Button } from '@lidofinance/lido-ui';
import useCalcStoragePrice from 'hooks/useCalcStoragePrice';
import * as yup from 'yup';
import { FormikValues } from 'formik';
import { ERRORS } from 'utils';

export const TYPE_UNSTAKE = {
  instant: 'instant',
  delayed: 'delayed',
};

export const FormUnstake: FormProps = ({ typeForm }) => {
  const { functionCall } = useContractMethods();
  const [typeUnstake, setTypeUnstake] = useState(TYPE_UNSTAKE.instant);
  const { connected, statsAccStakeUnstake, checkEpochSynchronized } =
    useAccount();
  const { validator, setValidator, isCheckedInvestor, setCheckedInvestor } =
    useSelector();
  const { investmentValidators } = useInvestments();
  const storagePrice = useCalcStoragePrice({
    validator: validator.accountId,
    validatorsCoverage:
      statsAccStakeUnstake.storageStakingRequestedCoverage
        .delayedWithdrawFromValidator?.[1],
    isCheckedInvestor,
    covarage:
      statsAccStakeUnstake.storageStakingRequestedCoverage.delayedWithdraw,
  });

  const submit = useCallback(
    async ({ amount }: FormikValues) => {
      const epoch = await checkEpochSynchronized(ERRORS.epochSynchronizedTrx);

      if (!epoch) return;

      switch (typeUnstake) {
        case TYPE_UNSTAKE.delayed:
          return isCheckedInvestor
            ? await functionCall({
                methodName: 'delayed_withdraw_from_validator',
                value: amount,
                validatorId: validator.accountId,
                storagePrice,
              })
            : await functionCall({
                methodName: 'delayed_withdraw',
                value: amount,
                storagePrice,
              });
        case TYPE_UNSTAKE.instant:
          return await functionCall({
            methodName: 'instant_withdraw',
            value: amount,
          });
        default:
      }
    },
    [
      checkEpochSynchronized,
      functionCall,
      isCheckedInvestor,
      storagePrice,
      typeUnstake,
      validator.accountId,
    ],
  );

  const balance = () => {
    if (typeUnstake === TYPE_UNSTAKE.delayed) {
      return isCheckedInvestor
        ? validator.balance
        : statsAccStakeUnstake.balanceStaked.staked;
    }

    return statsAccStakeUnstake.balanceStaked.staked;
  };

  const generalFund = () => {
    if (typeUnstake === TYPE_UNSTAKE.delayed) {
      return isCheckedInvestor
        ? statsAccStakeUnstake.managementFund.investmentStakedBalance
        : statsAccStakeUnstake.managementFund.stakedBalance;
    }
    return statsAccStakeUnstake.managementFund.unstakedBalance;
  };

  const schema = yup
    .number()
    .typeError('Amount must be a number')
    .test(
      'fund',
      `Amount must not exceed available unstake balance: ${generalFund()}`,
      (amount) => {
        if (!generalFund()) return true;
        return Number(amount) <= Number(generalFund());
      },
    );

  const { values, errors, handleChange, handleSubmit, setValues, isValid } =
    useInput({
      schema,
      validator: validator.accountId,
      balance: balance(),
      checked: isCheckedInvestor,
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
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
            <Button
              type="submit"
              fullwidth
              disabled={!isValid || !values.amount}
            >
              Submit
            </Button>
          ) : (
            <WalletConnect fullwidth />
          )}
        </form>

        <FormInfo
          symbol={SymbolChain.NEAR}
          amount={values.amount}
          typeForm={typeForm}
          typeUnstake={typeUnstake}
          balance={balance()}
          accStoragePrice={
            statsAccStakeUnstake.storageStakingPrice.storageTokenAccount
          }
        />
        {/*{typeUnstake === TYPE_UNSTAKE.instant && connected && (*/}
        {/*  <DataTableRow title="Instant unstake fee">0.3%</DataTableRow>*/}
        {/*)}*/}

        {typeUnstake === TYPE_UNSTAKE.delayed && connected && (
          <InfoPanel>
            Your stake will take &#8776;4 days (8 epochs) to completely
            deactivate upon Unstaking.
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
