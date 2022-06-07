import React, { useCallback } from 'react';
import { Button, DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { CustomInput, FormWrapper, Header, InputWrapper } from './FormStyles';
import MaxButton from '../maxButton';
import { TFormStake } from './types';
import { useInput } from '../../hooks';
import { utils } from 'near-api-js';
import { toPrecision } from '../../utils/helpers';
import { SYMBOL_EX_NEAR } from '../../config/symbolChain';
import useContract from '../../hooks/useContract';
import TokenIcon from '../tokenIcon';
import Near from '../../assets/icons/near.svg';

export const FormStake: TFormStake = (props) => {
  const { connected, connect, balance } = props;
  const { stake } = useContract();

  const submit = useCallback(async ({ amount }) => {
    await stake(amount);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            <Button onClick={connect} fullwidth>
              Connect wallet
            </Button>
          )}
        </form>

        <DataTable>
          <DataTableRow title="You will receive">
            &#8776; {toPrecision(values.amount / 0.9) || '0.0'} {SYMBOL_EX_NEAR}
          </DataTableRow>
          <DataTableRow title="Exchange rate">0</DataTableRow>
          {/*<DataTableRow title="Transaction cost">0.00001 Near</DataTableRow>*/}
          <DataTableRow title="Staking rewards fee">10%</DataTableRow>
        </DataTable>
      </FormWrapper>
    </>
  );
};
