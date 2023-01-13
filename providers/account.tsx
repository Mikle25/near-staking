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
import InvestmentsProvider from './investments';
import { utils, keyStores } from 'near-api-js';
import { handleError } from 'utils';
import { IEpoch, IFullStatsAcc } from 'types/methodsContract';
import { toast } from 'react-toastify';
import { availableBalance } from 'utils/helpers';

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
      stakedNear: string;
      stakedToken: string;
      investments: {
        near: string;
        token: string;
      };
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
    storageStakingRequestedCoverage: {
      delayedWithdraw: string;
      delayedWithdrawFromValidator: [string, string[]] | null;
      deposit: string;
      depositOnValidator: [string, string[]] | null;
    };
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
      stakedNear: '0',
      stakedToken: '0',
      investments: {
        near: '0',
        token: '0',
      },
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
    storageStakingRequestedCoverage: {
      delayedWithdraw: '0',
      delayedWithdrawFromValidator: null,
      deposit: '0',
      depositOnValidator: null,
    },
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
    await new keyStores.BrowserLocalStorageKeyStore().clear();

    setAccountId('');
    setConnected(walletConnection.isSignedIn());
    setBalanceNear('0');
    setStatsAccStakeUnstake({
      balanceStaked: {
        totalToken: '0',
        totalNear: '0',
        stakedNear: '0',
        stakedToken: '0',
        investments: {
          near: '0',
          token: '0',
        },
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
      storageStakingRequestedCoverage: {
        delayedWithdraw: '0',
        delayedWithdrawFromValidator: null,
        deposit: '0',
        depositOnValidator: null,
      },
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

    try {
      setLoading(true);

      const acc = walletConnection.account();
      const respBalance = await acc.getAccountBalance();
      const fullStatsAcc: IFullStatsAcc = await functionView(
        'get_full_for_account',
        acc.accountId,
      );

      const availableNearBalance = availableBalance({
        total: respBalance.total,
        staked: respBalance.stateStaked,
      });

      setBalanceNear(availableNearBalance);

      setStatsAccStakeUnstake({
        balanceStaked: {
          totalToken: utils.format.formatNearAmount(
            fullStatsAcc.account_balance.base_account_balance !== null
              ? fullStatsAcc.account_balance.base_account_balance.token_balance
              : '0',
          ),
          totalNear: utils.format.formatNearAmount(
            fullStatsAcc.account_balance.base_account_balance !== null
              ? fullStatsAcc.account_balance.base_account_balance
                  .common_near_balance
              : '0',
          ),
          stakedNear: utils.format.formatNearAmount(
            fullStatsAcc.account_balance.base_account_balance !== null
              ? fullStatsAcc.account_balance.base_account_balance
                  .classic_near_balance
              : '0',
          ),
          stakedToken: utils.format.formatNearAmount(
            fullStatsAcc.account_balance.base_account_balance !== null
              ? fullStatsAcc.account_balance.base_account_balance
                  .classic_near_balance_token_coverage
              : '0',
          ),
          investments: {
            near: utils.format.formatNearAmount(
              fullStatsAcc.account_balance?.investment_account_balance
                ?.near_balance ?? '0',
            ),
            token: utils.format.formatNearAmount(
              fullStatsAcc.account_balance?.investment_account_balance
                ?.near_balance_token_coverage ?? '0',
            ),
          },
        },
        managementFund: {
          unstakedBalance: utils.format.formatNearAmount(
            fullStatsAcc.full.fund?.classic_unstaked_balance ?? '0',
          ),
          stakedBalance: utils.format.formatNearAmount(
            fullStatsAcc.full.fund?.classic_staked_balance ?? '0',
          ),
          total: utils.format.formatNearAmount(
            fullStatsAcc.full.fund?.common_balance ?? '0',
          ),
          investmentStakedBalance: utils.format.formatNearAmount(
            fullStatsAcc.full.fund.investment_staked_balance ?? '0',
          ),
        },
        isAccRegistered:
          fullStatsAcc.account_balance.base_account_balance !== null ?? false,
        storageStakingPrice: {
          storageDelayedWithdrawalFundAccount: utils.format.formatNearAmount(
            fullStatsAcc.full.storage_staking_price
              ?.per_delayed_withdrawal_fund_delayed_withdrawal ?? '0',
          ),
          storageTokenAccount: utils.format.formatNearAmount(
            fullStatsAcc.full.storage_staking_price
              ?.per_fungible_token_account ?? '0',
          ),
        },
        delayedWithdrawalDetails: {
          epoch:
            fullStatsAcc.delayed_withdrawal_details
              ?.epoch_quantity_to_take_delayed_withdrawal,
          balance: utils.format.formatNearAmount(
            fullStatsAcc.delayed_withdrawal_details?.near_amount ?? '0',
          ),
        },
        isInvestor:
          fullStatsAcc.account_balance.investment_account_balance !== null ??
          false,
        storageStakingRequestedCoverage: {
          delayedWithdraw: utils.format.formatNearAmount(
            fullStatsAcc.storage_staking_requested_coverage
              ?.per_method_delayed_withdraw,
          ),
          delayedWithdrawFromValidator:
            fullStatsAcc.storage_staking_requested_coverage
              ?.per_method_delayed_withdraw_from_validator,
          deposit: utils.format.formatNearAmount(
            fullStatsAcc.storage_staking_requested_coverage?.per_method_deposit,
          ),
          depositOnValidator:
            fullStatsAcc.storage_staking_requested_coverage
              ?.per_method_deposit_on_validator,
        },
      });
    } catch (e) {
      handleError(e);
    } finally {
      setLoading(false);
    }
  }, [functionView, initialNear]);

  useEffect(() => {
    (async () => {
      const { walletConnection } = await initialNear();

      if (!walletConnection.isSignedIn()) return;

      const accId = walletConnection.account().accountId;
      const respBalance = await walletConnection.account().getAccountBalance();

      const availableNearBalance = availableBalance({
        total: respBalance.total,
        staked: respBalance.stateStaked,
      });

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
