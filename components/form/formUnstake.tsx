import { Button, Input, Steth } from '@lidofinance/lido-ui';
import React, { FormEventHandler } from 'react';
import { FormWrapper, Header, InputWrapper } from './FormStyles';
import { TFormUnstake } from './types';
import MaxButton from '../maxButton';

export const FormUnstake: TFormUnstake = (props) => {
  const { connected, connect } = props;
  const handleSubmit: FormEventHandler<HTMLFormElement> | undefined = (e) => {
    e.preventDefault();
    alert('Submitted');
  };

  return (
    <FormWrapper>
      <Header>Unstake</Header>
      <form action="" method="post" onSubmit={handleSubmit}>
        <InputWrapper>
          <Input
            fullwidth
            placeholder="0"
            rightDecorator={<MaxButton />}
            leftDecorator={<Steth />}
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
    </FormWrapper>
  );
};
