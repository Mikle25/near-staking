import {
  WalletCard,
  WalletCardBalance,
  WalletCardRow,
  WalletCardAccount,
} from 'components/walletCard';
import { Divider, Text } from '@lidofinance/lido-ui';
import FormatToken from 'components/formatToken';
import { WalletComponent } from './types';
import { useAccount } from '../../providers/account';
import { SymbolChain } from '../../config/symbolChain';
import { useStats } from '../../providers/stats';
import { toPercentage } from '../../utils/helpers';

const Wallet: WalletComponent = (props) => {
  const { accountId, loading, balanceStNear, balanceNear } = useAccount();
  const { stats } = useStats();

  return (
    <WalletCard {...props}>
      <WalletCardRow>
        <WalletCardBalance
          title={`Available ${SymbolChain.NEAR} balance`}
          loading={loading}
          value={
            <FormatToken balance={balanceNear} symbol={SymbolChain.NEAR} />
          }
        />
        <WalletCardAccount account={accountId} />
      </WalletCardRow>

      <Divider />

      <WalletCardRow>
        <WalletCardBalance
          small
          title={`${SymbolChain.EX_NEAR} balance`}
          loading={loading}
          value={
            <FormatToken balance={balanceStNear} symbol={SymbolChain.EX_NEAR} />
          }
        />

        <WalletCardBalance
          title={'APY'}
          value={
            <>
              <Text
                as="span"
                style={{ color: '#53BA95', fontWeight: 600 }}
                size="sm"
              >
                {toPercentage(stats.apr)}
              </Text>
            </>
          }
        />
        {/*<WalletCardBalance*/}
        {/*  small*/}
        {/*  title="Token balance"*/}
        {/*  loading={wsteth.initialLoading}*/}
        {/*  value={*/}
        {/*    <>*/}
        {/*      <FormatToken amount={wsteth.data} symbol="wstETH" />*/}
        {/*      <TokenToWallet address={wstethAddress} />*/}
        {/*    </>*/}
        {/*  }*/}
        {/*/>*/}
      </WalletCardRow>
    </WalletCard>
  );
};

const WalletWrapper: WalletComponent = (props) => {
  const { connected } = useAccount();
  return <>{connected && <Wallet {...props} />}</>;
};

export default WalletWrapper;
