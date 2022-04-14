import { Tooltip } from '@lidofinance/lido-ui';
import { TokenToWalletStyle } from './tokenToWalletStyles';
import { TokenToWalletComponent } from './types';

const TokenToWallet: TokenToWalletComponent = (props) => {
  const { address, ...rest } = props;

  return (
    <Tooltip placement="bottomLeft" title="Add tokens to wallet">
      <TokenToWalletStyle tabIndex={-1} {...rest} />
    </Tooltip>
  );
};

export default TokenToWallet;
