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
import { useAccount } from '../../providers/account';
import { SymbolChain } from '../../config/symbolChain';
import { formatDecimals } from 'utils/helpers';

const WalletButton: FC<ButtonProps> = (props) => {
  const { ...rest } = props;
  const { openModal } = useModal(MODAL.wallet);
  const { accountId, balanceNear } = useAccount();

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
          <FormatToken
            symbol={SymbolChain.NEAR}
            balance={formatDecimals(balanceNear)}
          />
        </WalledButtonBalanceStyle>
        <AddressBadge address={accountId} />
      </WalledButtonWrapperStyle>
    </WalledButtonStyle>
  );
};

export default WalletButton;
