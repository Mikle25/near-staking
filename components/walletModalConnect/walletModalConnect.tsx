import React, { FC, useCallback } from 'react';
import { Modal, ModalProps } from '@lidofinance/lido-ui';
import Terms from './walletModalConnectTerms';
import useLocalStorage from 'hooks/useLocalStorage';
import { ConnectButton } from './walletModalConnectStyles';
import NearWallet from '../../assets/icons/near.svg';
import { useAccount } from '../../providers/account';

const WalletModalConnect: FC<ModalProps> = (props) => {
  const { connectWallet } = useAccount();

  const { storedValue: checked, setValue: setChecked } = useLocalStorage(
    'checked',
    false,
  );

  const handleCheck = useCallback(() => {
    setChecked(!checked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  const wallet = {
    displayName: 'Near',
    icon: <img src={NearWallet} alt="wallet" width="38px" height="38px" />,
  };

  return (
    <Modal title="Connect wallet" {...props}>
      <Terms onChange={handleCheck} checked={checked} />
      <ConnectButton onClick={connectWallet} disabled={!checked}>
        {wallet.displayName}
        {wallet.icon}
      </ConnectButton>
    </Modal>
  );
};

export default WalletModalConnect;
