// import { Button } from '@lidofinance/lido-ui';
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
// import { FormikValues } from 'formik';
import SelectCustom from './SelectCustom';
import useSelector from '../../hooks/useSelector';
import { useInvestments } from '../../providers/investments';
// import InstantUnstakeModal from './instantUnstakeModal';
// import { ERRORS } from '../../utils';
import UnstakeModal from './unstakeModal';
import { Button, Text } from '@lidofinance/lido-ui';
import useCalcStoragePrice from 'hooks/useCalcStoragePrice';
import * as yup from 'yup';

export const TYPE_UNSTAKE = {
  instant: 'instant',
  delayed: 'delayed',
};

export const FormUnstake: FormProps = ({ typeForm }) => {
  const { functionCall } = useContractMethods();
  const [typeUnstake, setTypeUnstake] = useState(TYPE_UNSTAKE.instant);
  const { connected, statsAccStakeUnstake } = useAccount();
  const { validator, setValidator, isCheckedInvestor, setCheckedInvestor } =
    useSelector();
  const { investmentValidators } = useInvestments();
  const [isOpen, setOpen] = useState(false);
  const storagePrice = useCalcStoragePrice({
    validator: validator.accountId,
    validatorsCoverage:
      statsAccStakeUnstake.storageStakingRequestedCoverage
        .delayedWithdrawFromValidator?.[1],
    isCheckedInvestor,
    covarage:
      statsAccStakeUnstake.storageStakingRequestedCoverage.delayedWithdraw,
  });

  const handleRequest = useCallback(
    async (amount: string) => {
      switch (typeUnstake) {
        case TYPE_UNSTAKE.delayed:
          return isCheckedInvestor
            ? functionCall({
                methodName: 'delayed_withdraw_from_validator',
                value: amount,
                validatorId: validator.accountId,
                storagePrice,
              })
            : functionCall({
                methodName: 'delayed_withdraw',
                value: amount,
                storagePrice,
              });
        case TYPE_UNSTAKE.instant:
          return functionCall({
            methodName: 'instant_withdraw',
            value: amount,
          });
        default:
      }
    },
    [
      typeUnstake,
      isCheckedInvestor,
      functionCall,
      validator.accountId,
      storagePrice,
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
      .max(Number(balance()), `Amount must not exceed: ${balance()}`)
      .test(
        'fund',
        `Amount shouldn't be more than fund: ${generalFund()}`,
        (amount) => {
          if (!generalFund()) return true;
          return Number(amount) <= Number(generalFund());
        },
      ),
  });

  const {
    values,
    errors,
    handleChange,
    // handleSubmit,
    setValues,
    handleReset,
    isValid,
  } = useInput({
    schema,
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    onSubmit: () => {},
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
        <form onSubmit={(e) => e.preventDefault()}>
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
            // typeUnstake === TYPE_UNSTAKE.instant &&
            // isValid &&
            // !!values.amount ? (
            //   <InstantUnstakeModal
            //     amount={values.amount}
            //     handleReset={handleReset}
            //   />
            // ) : (
            //   <Button fullwidth type="submit">
            //     Submit
            //   </Button>
            // )
            <>
              <Button
                onClick={() => {
                  if (!isValid || !values.amount) return;
                  setOpen(true);
                }}
                disabled={!isValid || !values.amount}
                fullwidth
              >
                Submit
              </Button>
              {isValid && !!values.amount && (
                <UnstakeModal
                  title={
                    typeUnstake === TYPE_UNSTAKE.instant
                      ? 'Instant Unstake'
                      : 'Delayed Unstake'
                  }
                  amount={values.amount}
                  open={isOpen}
                  setOpen={setOpen}
                  submit={handleRequest}
                  handleReset={handleReset}
                  info={
                    typeUnstake === TYPE_UNSTAKE.instant ? (
                      <>
                        <Text size="sm">Fee: 0,3%</Text>
                        <Text size="sm">
                          The funds will be unlocked right away.
                        </Text>
                      </>
                    ) : (
                      <>
                        <Text size="sm">
                          Your funds will be available in 8 epochs. Please note
                          that If you request an additional undelegation during
                          the unstaking period, your funds will be locked for
                          additional 8 epochs.
                        </Text>
                      </>
                    )
                  }
                />
              )}
            </>
          ) : (
            <WalletConnect fullwidth />
          )}
        </form>

        <FormInfo
          symbol={SymbolChain.NEAR}
          amount={values.amount}
          typeForm={typeForm}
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
