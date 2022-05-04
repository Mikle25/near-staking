import { FC } from 'react';
import { ButtonProps } from '@lidofinance/lido-ui';
import AddressBadge from 'components/addressBadge';
import {
  WalledButtonStyle,
  WalledButtonWrapperStyle,
  WalledButtonBalanceStyle,
} from './walletButtonStyles';
import { useModal } from 'hooks';
import FormatToken from 'components/formatToken';
import { MODAL } from 'providers';
import { useWallet } from '../../providers/wallet';
import { SYMBOL_NEAR } from '../../config/symbolChain';

const WalletButton: FC<ButtonProps> = (props) => {
  const { onClick, ...rest } = props;
  const { openModal } = useModal(MODAL.wallet);
  const { accountId, balance } = useWallet();

  return (
    <WalledButtonStyle
      size="sm"
      variant="text"
      color="secondary"
      onClick={openModal}
      {...rest}
    >
      <WalledButtonWrapperStyle>
        <WalledButtonBalanceStyle>
          <FormatToken symbol={SYMBOL_NEAR} balance={balance.available} />
        </WalledButtonBalanceStyle>
        <AddressBadge address={accountId} />
      </WalledButtonWrapperStyle>
    </WalledButtonStyle>
  );
};

export default WalletButton;
