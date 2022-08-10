import { FC } from 'react';
import WalletButton from 'components/walletButton';
import WalletConnect from 'components/walletConnect';
import ThemeToggler from 'components/themeToggler';
// import { HeaderWalletChainStyle } from './headerWalletStyles';
import { useAccount } from '../../providers/account';
import { DotNetwork, NetworkName } from './headerStyles';
import { useConnection } from '../../providers';

const HeaderWallet: FC = () => {
  const { connected } = useAccount();
  const { networkId } = useConnection();

  return (
    <>
      <NetworkName>
        <DotNetwork networkId={networkId} />
        <span>{networkId}</span>
      </NetworkName>
      {connected ? <WalletButton /> : <WalletConnect size="sm" />}
      <ThemeToggler />
    </>
  );
};

export default HeaderWallet;
