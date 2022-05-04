import { FC } from 'react';
import WalletButton from 'components/walletButton';
import WalletConnect from 'components/walletConnect';
import ThemeToggler from 'components/themeToggler';
// import { HeaderWalletChainStyle } from './headerWalletStyles';
import { useWallet } from '../../providers/wallet';
import { DotNetwork, NetworkName } from './headerStyles';
import { useConnection } from '../../providers';

const HeaderWallet: FC = () => {
  const { connected } = useWallet();
  const { networkId } = useConnection();

  return (
    <>
      <NetworkName>
        <DotNetwork />
        <span>{networkId}</span>
      </NetworkName>
      {connected ? <WalletButton /> : <WalletConnect size="sm" />}
      <ThemeToggler />
    </>
  );
};

export default HeaderWallet;
