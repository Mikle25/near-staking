import React, { useCallback, useMemo } from 'react';
import { Button } from '@lidofinance/lido-ui';
import { CustomInput, FormWrapper, Header, InputWrapper } from './FormStyles';
import MaxButton from '../maxButton';
import { TFormStake } from './types';
import { useInput } from '../../hooks';
import { utils } from 'near-api-js';
import { SYMBOL_EX_NEAR } from '../../config/symbolChain';
import useContract from '../../hooks/useContract';
import TokenIcon from '../tokenIcon';
import Near from '../../assets/icons/near.svg';
import WalletConnect from '../walletConnect';
import FormInfo from './formInfo';
import { toPrecision } from '../../utils/helpers';

export const FormStake: TFormStake = (props) => {
  const { connected, balance } = props;
  const { stake } = useContract();

  const submit = useCallback(
    async ({ amount }) => {
      await stake(amount);
    },
    [stake],
  );

  const { values, errors, handleChange, handleSubmit, setValues } = useInput({
    balance: balance?.available,
    walletConnected: connected,
    onSubmit: submit,
    initialValues: {
      amount: '',
    },
  });

  const onMax = () => {
    setValues({ amount: utils.format.formatNearAmount(balance?.available) });
  };

  const exchange = useMemo(() => {
    return toPrecision(values.amount);
  }, [values]);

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

        <FormInfo exchange={exchange} symbol={SYMBOL_EX_NEAR} />
      </FormWrapper>
    </>
  );
};
