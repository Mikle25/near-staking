import React, { useCallback } from 'react';
import { Button, Steth } from '@lidofinance/lido-ui';
import { CustomInput, FormWrapper, Header, InputWrapper } from './FormStyles';
import { useConnection } from '../../providers';
import MaxButton from '../maxButton';
import { TFormStake } from './types';
import { useInput } from '../../hooks';
import { utils } from 'near-api-js';

export const FormStake: TFormStake = (props) => {
  const { connected, connect, balance } = props;
  const { sendTokens } = useConnection();

  const submit = useCallback(async ({ amount }) => {
    await sendTokens(amount);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onMax = () => {
    setValues({ amount: utils.format.formatNearAmount(balance.available) });
  };

  const { values, errors, handleChange, handleSubmit, setValues } = useInput({
    balance: balance.available,
    walletConnected: connected,
    onSubmit: submit,
    initialValues: {
      amount: '',
    },
  });

  return (
    <FormWrapper>
      <Header>Stake</Header>
      <form onSubmit={handleSubmit}>
        <InputWrapper>
          <CustomInput
            name="amount"
            fullwidth
            placeholder="0"
            leftDecorator={<Steth />}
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
          <Button onClick={connect} fullwidth>
            Connect wallet
          </Button>
        )}
      </form>
    </FormWrapper>
  );
};
