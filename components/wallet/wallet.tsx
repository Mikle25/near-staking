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

const Wallet: WalletComponent = (props) => {
  const { accountId, balance, loading } = useWallet();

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
            <FormatToken
              balance={'100000000000000000000000000'}
              symbol={SYMBOL_EX_NEAR}
            />
          }
        />

        <WalletCardBalance
          title={'APY'}
          value={
            <>
              <Text style={{ color: '#53BA95' }} size="xs">
                {`4%`}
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
