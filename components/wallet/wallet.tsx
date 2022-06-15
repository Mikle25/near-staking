import {
  WalletCard,
  WalletCardBalance,
  WalletCardRow,
  WalletCardAccount,
} from 'components/walletCard';
import { Divider, Text } from '@lidofinance/lido-ui';
import FormatToken from 'components/formatToken';
import { WalletComponent } from './types';
import { useWallet } from '../../providers/wallet';
import { SYMBOL_NEAR, SYMBOL_EX_NEAR } from '../../config/symbolChain';
import { useStats } from '../../providers/stats';
import { toPercentage } from '../../utils/helpers';

const Wallet: WalletComponent = (props) => {
  const { accountId, balance, loading, balanceStNear } = useWallet();
  const { stats } = useStats();

  return (
    <WalletCard {...props}>
      <WalletCardRow>
        <WalletCardBalance
          title={`${SYMBOL_NEAR} balance`}
          loading={loading}
          value={
            <FormatToken balance={balance.available} symbol={SYMBOL_NEAR} />
          }
        />
        <WalletCardAccount account={accountId} />
      </WalletCardRow>

      <Divider />

      <WalletCardRow>
        <WalletCardBalance
          small
          title={`${SYMBOL_EX_NEAR} balance`}
          loading={false}
          value={
            <FormatToken balance={balanceStNear} symbol={SYMBOL_EX_NEAR} />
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
  const { connected } = useWallet();
  return <>{connected && <Wallet {...props} />}</>;
};

export default WalletWrapper;
