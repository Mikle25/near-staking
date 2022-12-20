import React, { useCallback } from 'react';
import { Button } from '@lidofinance/lido-ui';
import {
  FormWrapper,
  Header,
  InfoPanel,
  Input,
  InputWrapper,
} from './FormStyles';
import MaxButton from '../maxButton';
import type { FormProps } from './types';
import { useInput } from '../../hooks';
import { SymbolChain } from '../../config/symbolChain';
import useContractMethods from '../../hooks/useContractMethods';
import TokenIcon from '../tokenIcon';
import Near from '../../assets/icons/near.svg';
import WalletConnect from '../walletConnect';
import FormInfo from './formInfo';
import { useAccount } from '../../providers/account';
import { FormikValues } from 'formik';
import SelectCustom from './SelectCustom';
import useSelector from '../../hooks/useSelector';
import { useInvestments } from '../../providers/investments';
import { ERRORS } from '../../utils';
import useCalcStoragePrice from 'hooks/useCalcStoragePrice';
import * as yup from 'yup';

export const FormStake: FormProps = ({ typeForm }) => {
  const { functionCall } = useContractMethods();
  const {
    balanceNear,
    connected,
    statsAccStakeUnstake,
    checkEpochSynchronized,
  } = useAccount();
  const { allValidators } = useInvestments();
  const { isCheckedInvestor, validator, setValidator, setCheckedInvestor } =
    useSelector();
  const storagePrice = useCalcStoragePrice({
    validatorsCoverage:
      statsAccStakeUnstake.storageStakingRequestedCoverage
        .depositOnValidator?.[1],
    validator: validator.accountId,
    isCheckedInvestor: isCheckedInvestor,
    covarage: statsAccStakeUnstake.storageStakingRequestedCoverage.deposit,
  });

  const onSubmit = useCallback(
    async ({ amount }: FormikValues) => {
      const epoch = await checkEpochSynchronized(ERRORS.epochSynchronizedTrx);

      if (!epoch) return;

      isCheckedInvestor
        ? await functionCall({
            methodName: 'deposit_on_validator',
            value: amount,
            validatorId: validator.accountId,
            storagePrice,
          })
        : await functionCall({
            methodName: 'deposit',
            value: amount,
            storagePrice,
          });
    },
    [
      storagePrice,
      checkEpochSynchronized,
      isCheckedInvestor,
      functionCall,
      validator.accountId,
    ],
  );

  const balance = () => {
    if (Number(balanceNear) <= 0) return '0';

    return balanceNear;
  };

  const schema = yup.object().shape({
    amount: yup
      .number()
      .test('walletConnected', 'Please connect your wallet', () => connected)
      .test('checkedValidator', 'Please select a validator', () =>
        isCheckedInvestor ? !!validator.accountId : true,
      )
      .required('Amount is required')
      .typeError('Amount must be a number')
      .test(
        'notNegative',
        'Amount must not be negative',
        (amount) => Number(amount) >= 0,
      )
      .test(
        'isZero',
        'Amount must not be equal zero',
        (amount) => !!Number(amount),
      )
      .min(1, 'Min 1')
      .max(Number(balance()), `Amount must not exceed: ${balance()}`),
  });

  const { values, errors, handleChange, handleSubmit, setValues, isValid } =
    useInput({
      schema,
      onSubmit: onSubmit,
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
      <Header>Stake</Header>

      <FormWrapper>
        <form
          onSubmit={(e) => {
            e.preventDefault();

            handleSubmit();
          }}
        >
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
            <Button
              fullwidth
              type="submit"
              disabled={!isValid || !values.amount}
            >
              Submit
            </Button>
          ) : (
            <WalletConnect fullwidth />
          )}
        </form>

        <FormInfo
          amount={values.amount}
          symbol={SymbolChain.EX_NEAR}
          isAccountRegistered={statsAccStakeUnstake?.isAccRegistered}
          storagePrice={storagePrice}
          typeForm={typeForm}
        />

        {!statsAccStakeUnstake?.isAccRegistered && (
          <InfoPanel>
            Please note that{' '}
            {statsAccStakeUnstake.storageStakingPrice.storageTokenAccount}{' '}
            {SymbolChain.NEAR} will be deducted from your initial delegation for
            account creation. This amount will be returned once you completely
            unstake your funds.
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
