import { Button, Input } from '@lidofinance/lido-ui';
import React, { useCallback, useMemo } from 'react';
import { FormWrapper, Header, InfoPanel, InputWrapper } from './FormStyles';
import { TFormUnstake } from './types';
import MaxButton from '../maxButton';
import TokenIcon from '../tokenIcon';
import stNear from '../../assets/icons/stNear.svg';
import useContract from '../../hooks/useContract';
import { useInput } from '../../hooks';
import { utils } from 'near-api-js';
import WalletConnect from '../walletConnect';
import { SYMBOL_NEAR } from '../../config/symbolChain';
import { toPrecision } from '../../utils/helpers';
import FormInfo from './formInfo';

export const FormUnstake: TFormUnstake = (props) => {
  const { connected, balance } = props;
  const { withdraw } = useContract();

  const submit = useCallback(
    async ({ amount }) => {
      await withdraw(amount);
    },
    [withdraw],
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
    setValues({ amount: utils.format.formatNearAmount(balance) });
  };

  const exchange = useMemo(() => {
    return toPrecision(values.amount);
  }, [values]);

  return (
    <>
      <Header>Unstake</Header>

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

        <FormInfo symbol={SYMBOL_NEAR} exchange={exchange} />

        <InfoPanel>
          Your stake will take &#8776;2 days (4 epochs) to completely deactivate
          upon Unstaking.
        </InfoPanel>
      </FormWrapper>
    </>
  );
};
