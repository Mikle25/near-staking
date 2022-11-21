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
import { FC, useCallback, useMemo } from 'react';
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
import { useConnection } from '../../providers';

const WalletModal: FC<ModalProps> = (props) => {
  const { onClose } = props;
  const { accountId, disconnect } = useAccount();
  const { configNear } = useConnection();

  const handleDisconnect = useCallback(() => {
    disconnect?.();
    onClose?.();
  }, [disconnect, onClose]);

  const handleCopy = useCopyToClipboard(accountId ?? '');

  const walletLink = useMemo(() => {
    if (!configNear) return;
    return configNear.walletUrl;
  }, [configNear]);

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
          <a href={walletLink} target="_blank" rel="noreferrer">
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
