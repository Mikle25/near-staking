import {
  WalletCard,
  WalletCardBalance,
  WalletCardRow,
  WalletCardAccount,
} from 'components/walletCard';
import { Divider, InlineLoader, Text } from '@lidofinance/lido-ui';
import FormatToken from 'components/formatToken';
import { WalletComponent } from './types';
import { useAccount } from '../../providers/account';
import { SymbolChain } from '../../config/symbolChain';
import { useStats } from '../../providers/stats';
import { toPercentage } from '../../utils/helpers';
import {
  Accordion,
  AccordionItem,
  AccordionWrapper,
  WalletBtn,
  WalletDirection,
} from './WalletStyles';
import { useInvestments } from '../../providers/investments';
// import { utils } from 'near-api-js';

const Wallet: WalletComponent = (props) => {
  const { accountId, loading, balanceNear, statsAccStakeUnstake, isInvestor } =
    useAccount();
  const { totalInvestment, isInvestmentsBalance } = useInvestments();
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
          title={`Staked balance ${SymbolChain.EX_NEAR}`}
          loading={loading}
          value={
            <div>
              <FormatToken
                balance={statsAccStakeUnstake.balanceStaked.token}
                symbol={SymbolChain.EX_NEAR}
              />
              <div>
                <FormatToken
                  balance={statsAccStakeUnstake.balanceStaked.near}
                  symbol={SymbolChain.NEAR}
                  style={{
                    fontWeight: 400,
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.5)',
                  }}
                />
              </div>
            </div>
          }
        />

        <WalletDirection direction="column">
          <span>APY</span>
          <Text
            as="span"
            style={{ color: '#53BA95', fontWeight: 600 }}
            size="sm"
          >
            {toPercentage(stats.apr)}
          </Text>
        </WalletDirection>
      </WalletCardRow>

      {isInvestor && totalInvestment && (
        <>
          <Divider />

          <WalletCardRow>
            {loading ? (
              <InlineLoader />
            ) : (
              <AccordionWrapper>
                <Accordion
                  summary={`Total investments: ${totalInvestment} ${SymbolChain.EX_NEAR}`}
                >
                  {isInvestmentsBalance.map((e) => (
                    <AccordionItem key={e.account_id}>
                      <span>{e.account_id}</span>
                      <FormatToken
                        balance={e.balance}
                        symbol={SymbolChain.EX_NEAR}
                      />
                    </AccordionItem>
                  ))}
                </Accordion>
              </AccordionWrapper>
            )}
          </WalletCardRow>
        </>
      )}

      {props.switch === 'UNSTAKE' &&
        isFinite(
          statsAccStakeUnstake.epochQuantityToTakeDelayedWithdrawal as number,
        ) && (
          <>
            {/*Add a check to see if the amount is available for withdrawal.*/}
            <Divider />

            <WalletCardRow>
              <WalletCardBalance
                small
                title="Available balance for withdrawal"
                loading={loading}
                value={
                  <>
                    <FormatToken balance={'1'} symbol={SymbolChain.NEAR} />
                    {/*<TokenToWallet address={wstethAddress} />*/}
                  </>
                }
              />

              <WalletDirection align="center">
                <WalletBtn
                  disabled={
                    !!statsAccStakeUnstake.epochQuantityToTakeDelayedWithdrawal
                  }
                >
                  Claim
                </WalletBtn>
              </WalletDirection>
            </WalletCardRow>
          </>
        )}
    </WalletCard>
  );
};

const WalletWrapper: WalletComponent = (props) => {
  const { connected } = useAccount();
  return <>{connected && <Wallet {...props} />}</>;
};

export default WalletWrapper;
