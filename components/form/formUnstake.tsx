import { Button, DataTable, DataTableRow, Input } from '@lidofinance/lido-ui';
import React, { useCallback } from 'react';
import { FormWrapper, Header, InfoPanel, InputWrapper } from './FormStyles';
import { TFormUnstake } from './types';
import MaxButton from '../maxButton';
import { TokenIcon } from '../tokenIcon/tokenIcon';
import stNear from '../../assets/icons/stNear.svg';
import useContract from '../../hooks/useContract';
import { useInput } from '../../hooks';
import { utils } from 'near-api-js';

export const FormUnstake: TFormUnstake = (props) => {
  const { connected, connect } = props;
  const { unstake } = useContract();

  const submit = useCallback(async ({ amount }) => {
    await unstake(amount);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { values, errors, handleChange, handleSubmit, setValues } = useInput({
    balance: '23243243542345353242343233',
    walletConnected: connected,
    onSubmit: submit,
    initialValues: {
      amount: '',
    },
  });

  const onMax = () => {
    setValues({ amount: utils.format.formatNearAmount('2234324323423423423') });
  };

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
            <Button onClick={connect} fullwidth>
              Connect wallet
            </Button>
          )}
        </form>

        <DataTable>
          <DataTableRow title="You will receive">0</DataTableRow>
          <DataTableRow title="Exchange rate">0</DataTableRow>
          {/*<DataTableRow title="Transaction cost">0</DataTableRow>*/}
          <DataTableRow title="Staking rewards fee">10%</DataTableRow>
        </DataTable>

        <InfoPanel>
          Your stake will take &#8776;2 days (4 epochs) to completely deactivate
          upon Unstaking.
        </InfoPanel>
      </FormWrapper>
    </>
  );
};
