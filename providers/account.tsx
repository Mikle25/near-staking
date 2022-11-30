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
import useContract from '../hooks/useContract';
import { formatYoctoNEARtoNear } from '../utils/helpers';
import InvestmentsProvider from './investments';
import { utils } from 'near-api-js';
import { handleError } from 'utils';
import {
  // IBalanceStaked,
  // IDelayWithdrawalDetails,
  IEpoch,
  IFullStats,
  // IFund,
  // IStorageStakingPrice,
} from 'types/methodsContract';
import { ToastError } from '@lidofinance/toast';

// trx fees NEAR in yoctoⓃ
const RESERVED_FOR_TRX_FEES = 50000000000000000000000;

interface InitialState {
  accountId: string;
  connected: boolean;
  disconnect: () => Promise<void>;
  loading: boolean;
  balanceNear: string;
  connectWallet: () => Promise<void>;
  getInvestment: (amount: string) => Promise<string>;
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
    };
    isAccRegistered: boolean;
    storageStakingPrice: string;
    delayedWithdrawalDetails: {
      epoch: number | undefined;
      balance: string;
    };
    isInvestor: boolean;
  };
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
    },
    isAccRegistered: false,
    storageStakingPrice: '0',
    delayedWithdrawalDetails: {
      epoch: undefined,
      balance: '0',
    },
    isInvestor: false,
  },
};

const AccountContext = createContext({} as InitialState);

const AccountProvider: FC = ({ children }) => {
  const { initialNear } = useConnection();
  const [accountId, setAccountId] = useState(initialState.accountId);
  const [connected, setConnected] = useState(initialState.connected);
  const [loading, setLoading] = useState(initialState.connected);
  const [balanceNear, setBalanceNear] = useState(initialState.balanceNear);
  const [statsAccStakeUnstake, setStatsAccStakeUnstake] = useState<
    InitialState['statsAccStakeUnstake']
  >(initialState.statsAccStakeUnstake);

  const { functionCall, functionView } = useContract();

  // Connect wallet
  const connectWallet = useCallback(async () => {
    const { walletConnection, contract_id } = await initialNear();

    try {
      await walletConnection.requestSignIn({ contractId: contract_id });
    } catch (e) {
      handleError(e);
    }
  }, [initialNear]);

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
      },
      isAccRegistered: false,
      storageStakingPrice: '0',
      delayedWithdrawalDetails: {
        epoch: undefined,
        balance: '0',
      },
      isInvestor: false,
    });
  }, [initialNear]);

  const accStats = useCallback(async () => {
    const { walletConnection } = await initialNear();

    const respEpoch: IEpoch = await functionView('get_current_epoch_height');

    if (!(respEpoch.network_epoch_height === respEpoch.pool_epoch_height)) {
      return ToastError('Epoch should be in synchronized state.');
    }

    try {
      setLoading(true);

      const acc = walletConnection.account();
      const respBalance = await acc.getAccountBalance();
      // const respBalanceStaked: IBalanceStaked = await functionView(
      //   'get_account_balance',
      //   acc.accountId,
      // );
      //
      // const respStorageStakingPrice: IStorageStakingPrice = await functionView(
      //   'get_storage_staking_price',
      // );
      // const respManagementFund: IFund = await functionView('get_fund');
      // const respDelayedWithdrawalDetails: IDelayWithdrawalDetails =
      //   await functionView('get_delayed_withdrawal_details', acc.accountId);
      const fullStats: IFullStats = await functionView(
        'get_full',
        acc.accountId,
      );

      // const hash = window.location.search.match(/transactionHashes=\w+/)?.[0];
      // console.log(hash?.replace('transactionHashes=', ''));

      const availableNearBalance = formatYoctoNEARtoNear(
        +respBalance.total - +respBalance.stateStaked - RESERVED_FOR_TRX_FEES,
      );

      setBalanceNear(availableNearBalance);

      // setStatsAccStakeUnstake({
      //   balanceStaked: {
      //     totalToken: utils.format.formatNearAmount(
      //       respBalanceStaked.base_account_balance !== null
      //         ? respBalanceStaked.base_account_balance.token_balance
      //         : '0',
      //     ),
      //     totalNear: utils.format.formatNearAmount(
      //       respBalanceStaked.base_account_balance !== null
      //         ? respBalanceStaked.base_account_balance.common_near_balance
      //         : '0',
      //     ),
      //     staked: utils.format.formatNearAmount(
      //       respBalanceStaked.base_account_balance !== null
      //         ? respBalanceStaked.base_account_balance.classic_near_balance
      //         : '0',
      //     ),
      //     investments: utils.format.formatNearAmount(
      //       respBalanceStaked?.investment_account_balance ?? '0',
      //     ),
      //   },
      //   managementFund: {
      //     unstakedBalance: utils.format.formatNearAmount(
      //       respManagementFund?.unstaked_balance ?? '0',
      //     ),
      //     stakedBalance: utils.format.formatNearAmount(
      //       respManagementFund?.staked_balance ?? '0',
      //     ),
      //     total: utils.format.formatNearAmount(
      //       respManagementFund?.common_balance ?? '0',
      //     ),
      //   },
      //   isAccRegistered:
      //     respBalanceStaked.base_account_balance !== null ?? false,
      //   storageStakingPrice: utils.format.formatNearAmount(
      //     respStorageStakingPrice?.per_fungible_token_account ?? '0',
      //   ),
      //   delayedWithdrawalDetails: {
      //     epoch:
      //       respDelayedWithdrawalDetails?.epoch_quantity_to_take_delayed_withdrawal,
      //     balance: utils.format.formatNearAmount(
      //       respDelayedWithdrawalDetails?.near_amount ?? '0',
      //     ),
      //   },
      //   isInvestor:
      //     respBalanceStaked.investment_account_balance !== null ?? false,
      // });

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
            fullStats.fund?.unstaked_balance ?? '0',
          ),
          stakedBalance: utils.format.formatNearAmount(
            fullStats.fund?.staked_balance ?? '0',
          ),
          total: utils.format.formatNearAmount(
            fullStats.fund?.common_balance ?? '0',
          ),
        },
        isAccRegistered:
          fullStats.account_balance.base_account_balance !== null ?? false,
        storageStakingPrice: utils.format.formatNearAmount(
          fullStats.storage_staking_price?.per_fungible_token_account ?? '0',
        ),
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
  }, [functionView, initialNear]);

  const getInvestment = useCallback(
    async (amount: string) => {
      try {
        const trx = await functionCall({
          methodName: 'instant_withdraw',
          value: amount,
        });

        return trx?.transaction.hash;
      } catch (e) {
        handleError(e);
      } finally {
        await accStats();
      }
    },
    [accStats, functionCall],
  );

  useEffect(() => {
    (async () => {
      const { walletConnection } = await initialNear();

      if (!walletConnection.isSignedIn()) return;

      const accId = walletConnection.account().accountId;
      const respBalance = await walletConnection.account().getAccountBalance();

      const availableNearBalance = formatYoctoNEARtoNear(
        +respBalance.total - +respBalance.stateStaked - RESERVED_FOR_TRX_FEES,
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
      getInvestment,
      statsAccStakeUnstake,
    };
  }, [
    connected,
    accountId,
    disconnect,
    loading,
    balanceNear,
    connectWallet,
    getInvestment,
    statsAccStakeUnstake,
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
