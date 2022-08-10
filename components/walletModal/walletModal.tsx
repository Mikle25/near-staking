import {
  ButtonIcon,
  Modal,
  ModalProps,
  Identicon,
  External,
  Copy,
} from '@lidofinance/lido-ui';
import { Address } from '@lidofinance/address';
import { useCopyToClipboard } from 'hooks';
import { FC, useCallback } from 'react';
import {
  WalletModalContentStyle,
  WalletModalConnectedStyle,
  WalletModalConnectorStyle,
  WalletModalDisconnectStyle,
  WalletModalAccountStyle,
  WalletModalAddressStyle,
  WalletModalActionsStyle,
} from './walletModalStyles';
import { useAccount } from '../../providers/account';
import useExplorerNear from '../../hooks/useExplorerNear';

const WalletModal: FC<ModalProps> = (props) => {
  const { onClose } = props;
  const { accountId, disconnect } = useAccount();

  const handleDisconnect = useCallback(() => {
    disconnect?.();
    onClose?.();
  }, [disconnect, onClose]);

  const handleCopy = useCopyToClipboard(accountId ?? '');
  const handleExplorerNear = useExplorerNear(accountId);

  return (
    <Modal title="Account" {...props}>
      <WalletModalContentStyle>
        <WalletModalConnectedStyle>
          <WalletModalConnectorStyle>Connected with</WalletModalConnectorStyle>

          <WalletModalDisconnectStyle
            size="xs"
            variant="outlined"
            onClick={handleDisconnect}
          >
            Disconnect
          </WalletModalDisconnectStyle>
        </WalletModalConnectedStyle>

        <WalletModalAccountStyle>
          <Identicon address={accountId ?? ''} />
          <WalletModalAddressStyle>
            <Address address={accountId ?? ''} symbols={6} />
          </WalletModalAddressStyle>
        </WalletModalAccountStyle>

        <WalletModalActionsStyle>
          <ButtonIcon
            onClick={handleCopy}
            icon={<Copy />}
            size="xs"
            variant="ghost"
          >
            Copy address
          </ButtonIcon>
          <a href={handleExplorerNear} target="_blank" rel="noreferrer">
            <ButtonIcon icon={<External />} size="xs" variant="ghost">
              View on Near
            </ButtonIcon>
          </a>
        </WalletModalActionsStyle>
      </WalletModalContentStyle>
    </Modal>
  );
};

export default WalletModal;
