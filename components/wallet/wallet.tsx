import {
  WalletCard,
  WalletCardBalance,
  WalletCardRow,
  WalletCardAccount,
} from 'components/walletCard';
// import { Divider } from '@lidofinance/lido-ui';
import FormatToken from 'components/formatToken';
import { WalletComponent } from './types';
import { useWallet } from '../../providers/wallet';

const Wallet: WalletComponent = (props) => {
  const { accountId, balance, loading } = useWallet();

  return (
    <WalletCard {...props}>
      <WalletCardRow>
        <WalletCardBalance
          title="Near balance"
          loading={loading}
          value={<FormatToken balance={balance.available} symbol="NEAR" />}
        />
        <WalletCardAccount account={accountId} />
      </WalletCardRow>
      {/*<Divider />*/}
      {/*<WalletCardRow>*/}
      {/*  <WalletCardBalance*/}
      {/*    small*/}
      {/*    title="Token balance"*/}
      {/*    loading={steth.initialLoading}*/}
      {/*    value={*/}
      {/*      <>*/}
      {/*        <FormatToken balance={balance.data} symbol="stETH" />*/}
      {/*        <TokenToWallet address={stethAddress} />*/}
      {/*      </>*/}
      {/*    }*/}
      {/*  />*/}
      {/*  <WalletCardBalance*/}
      {/*    small*/}
      {/*    title="Token balance"*/}
      {/*    loading={wsteth.initialLoading}*/}
      {/*    value={*/}
      {/*      <>*/}
      {/*        <FormatToken amount={wsteth.data} symbol="wstETH" />*/}
      {/*        <TokenToWallet address={wstethAddress} />*/}
      {/*      </>*/}
      {/*    }*/}
      {/*  />*/}
      {/*</WalletCardRow>*/}
    </WalletCard>
  );
};

const WalletWrapper: WalletComponent = (props) => {
  const { connected } = useWallet();
  return <>{connected && <Wallet {...props} />}</>;
};

export default WalletWrapper;
