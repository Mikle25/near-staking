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
import useTimer from '../../hooks/useTimer';
// import { utils } from 'near-api-js';

const Wallet: WalletComponent = (props) => {
  const { accountId, loading, balanceNear, statsAccStakeUnstake } =
    useAccount();
  const { totalInvestment, investmentValidators } = useInvestments();
  const { stats } = useStats();
  const time = useTimer(statsAccStakeUnstake.delayedWithdrawalDetails.epoch);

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
          title={`Staked balance`}
          loading={loading}
          value={
            <div>
              <FormatToken
                balance={statsAccStakeUnstake.balanceStaked.totalToken}
                symbol={SymbolChain.EX_NEAR}
              />
              <div>
                <FormatToken
                  balance={statsAccStakeUnstake.balanceStaked.totalNear}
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
          <Text size="xs" style={{ color: '#fff' }}>
            APY
          </Text>
          <Text
            as="span"
            style={{ color: '#53BA95', fontWeight: 600 }}
            size="sm"
          >
            {toPercentage(stats.apr)}
          </Text>
        </WalletDirection>
      </WalletCardRow>

      {statsAccStakeUnstake.isInvestor && totalInvestment && (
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
                  {investmentValidators.map((e) => (
                    <AccordionItem key={e.accountId}>
                      <span>{e.accountId}</span>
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

      {isFinite(
        statsAccStakeUnstake.delayedWithdrawalDetails.epoch as number,
      ) && (
        <>
          {/*Add a check to see if the amount is available for withdrawal.*/}
          <Divider />

          <WalletCardRow>
            <WalletCardBalance
              small
              title={
                !statsAccStakeUnstake.delayedWithdrawalDetails.epoch
                  ? 'Ready to claim'
                  : 'Awaiting Unbonding'
              }
              loading={loading}
              value={
                <>
                  <FormatToken
                    balance={
                      statsAccStakeUnstake.delayedWithdrawalDetails.balance
                    }
                    symbol={SymbolChain.NEAR}
                  />

                  <Text size="xxs">{time}</Text>
                </>
              }
            />

            <WalletDirection align="center">
              {!statsAccStakeUnstake.delayedWithdrawalDetails.epoch && (
                <WalletBtn>Claim</WalletBtn>
              )}
            </WalletDirection>
          </WalletCardRow>

          {/*<InfoPanel>*/}
          {/*  Your stake will take &#8776;4 days (8 epochs) to completely*/}
          {/*  deactivate upon Unstaking.*/}
          {/*</InfoPanel>*/}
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
