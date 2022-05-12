import { Button, DataTable, DataTableRow, Input } from '@lidofinance/lido-ui';
import React, { FormEventHandler } from 'react';
import { FormWrapper, Header, InfoPanel, InputWrapper } from './FormStyles';
import { TFormUnstake } from './types';
import MaxButton from '../maxButton';
import { TokenIcon } from '../tokenIcon/tokenIcon';
import stNear from '../../assets/icons/stNear.svg';

export const FormUnstake: TFormUnstake = (props) => {
  const { connected, connect } = props;
  const handleSubmit: FormEventHandler<HTMLFormElement> | undefined = (e) => {
    e.preventDefault();
    alert('Submitted');
  };

  return (
    <>
      <Header>Unstake</Header>

      <FormWrapper>
        <form action="" method="post" onSubmit={handleSubmit}>
          <InputWrapper>
            <Input
              fullwidth
              placeholder="0"
              rightDecorator={<MaxButton />}
              leftDecorator={<TokenIcon icon={stNear} alt={'token'} />}
              label="Token amount"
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
          <DataTableRow title="Transaction cost">0</DataTableRow>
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
