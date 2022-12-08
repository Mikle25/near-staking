import {
  createContext,
  FC,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useConnection } from './connect';
import useContractMethods from '../hooks/useContractMethods';
// import { formatYoctoNEARtoNear } from '../utils/helpers';
import InvestmentsProvider from './investments';
import { utils } from 'near-api-js';
import { ERRORS, handleError } from 'utils';
import { IEpoch, IFullStats } from 'types/methodsContract';
import { toast } from 'react-toastify';

// trx fees NEAR in yoctoⓃ
const RESERVED_FOR_TRX_FEES = '50000000000000000000000';

interface InitialState {
  accountId: string;
  connected: boolean;
  disconnect: () => Promise<void>;
  loading: boolean;
  balanceNear: string;
  connectWallet: () => Promise<void>;
  statsAccStakeUnstake: {
    balanceStaked: {
      totalToken: string;
      totalNear: string;
      staked: string;
      investments: string;
    };
    managementFund: {
      unstakedBalance: string;
      stakedBalance: string;
      total: string;
      investmentStakedBalance: string;
    };
    isAccRegistered: boolean;
    storageStakingPrice: {
      storageDelayedWithdrawalFundAccount: string;
      storageTokenAccount: string;
    };
    delayedWithdrawalDetails: {
      epoch: number | undefined;
      balance: string;
    };
    isInvestor: boolean;
  };
  checkEpochSynchronized: (msg: string) => Promise<boolean>;
  accStats: () => void;
}

const initialState = {
  connected: false,
  accountId: '',
  loading: false,
  balanceNear: '0',
  managementFund: {
    unstakedBalance: '0',
    stakedBalance: '0',
    total: '0',
  },
  statsAccStakeUnstake: {
    balanceStaked: {
      totalToken: '0',
      totalNear: '0',
      staked: '0',
      investments: '0',
    },
    managementFund: {
      unstakedBalance: '0',
      stakedBalance: '0',
      total: '0',
      investmentStakedBalance: '0',
    },
    isAccRegistered: false,
    storageStakingPrice: {
      storageDelayedWithdrawalFundAccount: '0',
      storageTokenAccount: '0',
    },
    delayedWithdrawalDetails: {
      epoch: undefined,
      balance: '0',
    },
    isInvestor: false,
  },
};

const AccountContext = createContext({} as InitialState);

const AccountProvider: FC = ({ children }) => {
  const { initialNear, contractId } = useConnection();
  const [accountId, setAccountId] = useState(initialState.accountId);
  const [connected, setConnected] = useState(initialState.connected);
  const [loading, setLoading] = useState(initialState.connected);
  const [balanceNear, setBalanceNear] = useState(initialState.balanceNear);
  const [statsAccStakeUnstake, setStatsAccStakeUnstake] = useState<
    InitialState['statsAccStakeUnstake']
  >(initialState.statsAccStakeUnstake);

  const { functionView } = useContractMethods();

  // Connect wallet
  const connectWallet = useCallback(async () => {
    const { walletConnection } = await initialNear();

    try {
      await walletConnection.requestSignIn({ contractId: contractId });
    } catch (e) {
      handleError(e);
    }
  }, [contractId, initialNear]);

  // Disconnect wallet
  const disconnect = useCallback(async () => {
    const { walletConnection } = await initialNear();

    walletConnection.signOut();
    window.localStorage.clear();

    setAccountId('');
    setConnected(walletConnection.isSignedIn());
    setBalanceNear('0');
    setStatsAccStakeUnstake({
      balanceStaked: {
        totalToken: '0',
        totalNear: '0',
        staked: '0',
        investments: '0',
      },
      managementFund: {
        unstakedBalance: '0',
        stakedBalance: '0',
        total: '0',
        investmentStakedBalance: '0',
      },
      isAccRegistered: false,
      storageStakingPrice: {
        storageDelayedWithdrawalFundAccount: '0',
        storageTokenAccount: '0',
      },
      delayedWithdrawalDetails: {
        epoch: undefined,
        balance: '0',
      },
      isInvestor: false,
    });
  }, [initialNear]);

  const checkEpochSynchronized = useCallback(
    async (msg: string) => {
      const respEpoch: IEpoch = await functionView('get_current_epoch_height');

      if (respEpoch.network_epoch_height !== respEpoch.pool_epoch_height) {
        toast.error(msg);
        return false;
      }

      return true;
    },
    [functionView],
  );

  const accStats = useCallback(async () => {
    const { walletConnection } = await initialNear();

    await checkEpochSynchronized(ERRORS.epochSynchronized);

    try {
      setLoading(true);

      const acc = walletConnection.account();
      const respBalance = await acc.getAccountBalance();
      const fullStats: IFullStats = await functionView(
        'get_full',
        acc.accountId,
      );

      // const hash = window.location.search.match(/transactionHashes=\w+/)?.[0];
      // console.log(hash?.replace('transactionHashes=', ''));

      const availableNearBalance = String(
        +utils.format.formatNearAmount(respBalance.total) -
          +utils.format.formatNearAmount(respBalance.stateStaked) -
          +utils.format.formatNearAmount(RESERVED_FOR_TRX_FEES),
      );

      setBalanceNear(availableNearBalance);

      setStatsAccStakeUnstake({
        balanceStaked: {
          totalToken: utils.format.formatNearAmount(
            fullStats.account_balance.base_account_balance !== null
              ? fullStats.account_balance.base_account_balance.token_balance
              : '0',
          ),
          totalNear: utils.format.formatNearAmount(
            fullStats.account_balance.base_account_balance !== null
              ? fullStats.account_balance.base_account_balance
                  .common_near_balance
              : '0',
          ),
          staked: utils.format.formatNearAmount(
            fullStats.account_balance.base_account_balance !== null
              ? fullStats.account_balance.base_account_balance
                  .classic_near_balance
              : '0',
          ),
          investments: utils.format.formatNearAmount(
            fullStats.account_balance?.investment_account_balance ?? '0',
          ),
        },
        managementFund: {
          unstakedBalance: utils.format.formatNearAmount(
            fullStats.fund?.classic_unstaked_balance ?? '0',
          ),
          stakedBalance: utils.format.formatNearAmount(
            fullStats.fund?.classic_staked_balance ?? '0',
          ),
          total: utils.format.formatNearAmount(
            fullStats.fund?.common_balance ?? '0',
          ),
          investmentStakedBalance: utils.format.formatNearAmount(
            fullStats.fund.investment_staked_balance ?? '0',
          ),
        },
        isAccRegistered:
          fullStats.account_balance.base_account_balance !== null ?? false,
        storageStakingPrice: {
          storageDelayedWithdrawalFundAccount: utils.format.formatNearAmount(
            fullStats.storage_staking_price
              ?.per_delayed_withdrawal_fund_account ?? '0',
          ),
          storageTokenAccount: utils.format.formatNearAmount(
            fullStats.storage_staking_price?.per_fungible_token_account ?? '0',
          ),
        },
        delayedWithdrawalDetails: {
          epoch:
            fullStats.delayed_withdrawal_details
              ?.epoch_quantity_to_take_delayed_withdrawal,
          balance: utils.format.formatNearAmount(
            fullStats.delayed_withdrawal_details?.near_amount ?? '0',
          ),
        },
        isInvestor:
          fullStats.account_balance.investment_account_balance !== null ??
          false,
      });
    } catch (e) {
      handleError(e);
    } finally {
      setLoading(false);
    }
  }, [checkEpochSynchronized, functionView, initialNear]);

  useEffect(() => {
    (async () => {
      const { walletConnection } = await initialNear();

      if (!walletConnection.isSignedIn()) return;

      const accId = walletConnection.account().accountId;
      const respBalance = await walletConnection.account().getAccountBalance();

      const availableNearBalance = String(
        +utils.format.formatNearAmount(respBalance.total) -
          +utils.format.formatNearAmount(respBalance.stateStaked) -
          +utils.format.formatNearAmount(RESERVED_FOR_TRX_FEES),
      );

      setConnected(walletConnection.isSignedIn());
      setAccountId(accId);
      setBalanceNear(availableNearBalance);

      await accStats();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNear]);

  const state = useMemo(() => {
    return {
      connected,
      accountId,
      disconnect,
      loading,
      balanceNear,
      connectWallet,
      statsAccStakeUnstake,
      checkEpochSynchronized,
      accStats,
    };
  }, [
    connected,
    accountId,
    disconnect,
    loading,
    balanceNear,
    connectWallet,
    statsAccStakeUnstake,
    checkEpochSynchronized,
    accStats,
  ]);

  return (
    <AccountContext.Provider value={state}>
      {statsAccStakeUnstake.isInvestor ? (
        <InvestmentsProvider>{children}</InvestmentsProvider>
      ) : (
        <>{children}</>
      )}
    </AccountContext.Provider>
  );
};

export default AccountProvider;

export const useAccount = (): InitialState => useContext(AccountContext);
