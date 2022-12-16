import React, { useCallback, useMemo } from 'react';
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
import { utils } from 'near-api-js';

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

  const storagePrice = useMemo(() => {
    const checkValidator =
      statsAccStakeUnstake.storageStakingRequestedCoverage.depositOnValidator?.[1].find(
        (e) => {
          return e.includes(validator.accountId);
        },
      );
    return checkValidator && isCheckedInvestor
      ? Number(utils.format.formatNearAmount(checkValidator[1]) || '0') +
          Number(statsAccStakeUnstake.storageStakingRequestedCoverage.deposit)
      : Number(statsAccStakeUnstake.storageStakingRequestedCoverage.deposit);
  }, [
    isCheckedInvestor,
    statsAccStakeUnstake.storageStakingRequestedCoverage.deposit,
    statsAccStakeUnstake.storageStakingRequestedCoverage.depositOnValidator,
    validator.accountId,
  ]);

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
            methodName: 'deposit_2',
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
    if (Number(balanceNear) <= 0) return 0;

    return Number(balanceNear);
  };

  const { values, errors, handleChange, handleSubmit, setValues, isValid } =
    useInput({
      balance: balance(),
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
      amount: String(balance()),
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
          storagePrice={
            storagePrice
            // isCheckedInvestor
            //   ? storagePrice
            //   : Number(
            //       statsAccStakeUnstake?.storageStakingRequestedCoverage.deposit,
            //     )
          }
          typeForm={typeForm}
        />

        {!statsAccStakeUnstake?.isAccRegistered && (
          <InfoPanel>
            Please note that up to 0.1 {SymbolChain.NEAR} will be charged on top
            of your delegation for account creation. This amount will be
            returned once you unstake your funds.
          </InfoPanel>
        )}
      </FormWrapper>
    </>
  );
};
