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

// trx fees NEAR in yoctoⓃ
const RESERVED_FOR_TRX_FEES = 50000000000000000000000;

interface InitialState {
  accountId: string;
  connected: boolean;
  disconnect: () => Promise<void>;
  isInvestor: boolean;
  loading: boolean;
  balanceNear: string;
  connectWallet: () => Promise<void>;
  getInvestment: (amount: string) => Promise<string>;
  statsAccStakeUnstake: {
    balanceStaked: {
      token: string;
      near: string;
    };
    managementFund: {
      unstakedBalance: string;
      stakedBalance: string;
      total: string;
    };
    isAccRegistered: boolean;
    storageStakingPrice: string;
    epochQuantityToTakeDelayedWithdrawal: number | undefined;
  };
}

const initialState = {
  connected: false,
  accountId: '',
  loading: false,
  isInvestor: false,
  balanceNear: '0',
  managementFund: {
    unstakedBalance: '0',
    stakedBalance: '0',
    total: '0',
  },
  statsAccStakeUnstake: {
    balanceStaked: {
      token: '0',
      near: '0',
    },
    managementFund: {
      unstakedBalance: '0',
      stakedBalance: '0',
      total: '0',
    },
    isAccRegistered: false,
    storageStakingPrice: '0',
    epochQuantityToTakeDelayedWithdrawal: undefined,
  },
};

const AccountContext = createContext({} as InitialState);

const AccountProvider: FC = ({ children }) => {
  const { initialNear } = useConnection();
  const [accountId, setAccountId] = useState(initialState.accountId);
  const [connected, setConnected] = useState(initialState.connected);
  const [loading, setLoading] = useState(initialState.connected);
  const [balanceNear, setBalanceNear] = useState(initialState.balanceNear);
  const [statsAccStakeUnstake, setStatsAccStakeUnstake] = useState(
    initialState.statsAccStakeUnstake,
  );
  const [isInvestor, setInvestor] = useState(initialState.isInvestor);

  const { functionCall, functionView } = useContract();

  // Connect wallet
  const connectWallet = useCallback(async () => {
    const { walletConnection, contract_id } = await initialNear();

    await walletConnection.requestSignIn({ contractId: contract_id });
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
        token: '0',
        near: '0',
      },
      managementFund: {
        unstakedBalance: '0',
        stakedBalance: '0',
        total: '0',
      },
      isAccRegistered: false,
      storageStakingPrice: '0',
      epochQuantityToTakeDelayedWithdrawal: undefined,
    });
  }, [initialNear]);

  const accStats = useCallback(async () => {
    const { walletConnection } = await initialNear();

    try {
      setLoading(true);

      const acc = walletConnection.account();
      const respBalance = await acc.getAccountBalance();
      const respBalanceStaked: string[] = await functionView(
        'get_account_balance',
        acc.accountId,
      );

      const respAccountRegistered: boolean = await functionView(
        'is_account_registered',
        acc.accountId,
      );
      const respStorageStakingPrice: {
        per_delayed_withdrawal_fund_account: string;
        per_delayed_withdrawal_fund_investment_withdrawal: string;
        per_fungible_token_account: string;
        per_validating_node_distribution: string;
        per_validating_node_investor: string;
        per_validating_node_validator: string;
      } = await functionView('get_storage_staking_price');
      const respManagementFund: string[] = await functionView(
        'get_management_fund',
      );
      const respEpochQuantityToTakeDelayedWithdrawal = await functionView(
        'get_epoch_quantity_to_take_delayed_withdrawal',
        acc.accountId,
      );

      // const hash = window.location.search.match(/transactionHashes=\w+/)?.[0];
      // console.log(hash?.replace('transactionHashes=', ''));

      const availableNearBalance = formatYoctoNEARtoNear(
        +respBalance.total - +respBalance.stateStaked - RESERVED_FOR_TRX_FEES,
      );

      setBalanceNear(availableNearBalance);

      setStatsAccStakeUnstake({
        balanceStaked: {
          token: utils.format.formatNearAmount(respBalanceStaked?.[0] ?? '0'),
          near: utils.format.formatNearAmount(respBalanceStaked?.[1] ?? '0'),
        },
        managementFund: {
          unstakedBalance: utils.format.formatNearAmount(
            respManagementFund?.[0] ?? '0',
          ),
          stakedBalance: utils.format.formatNearAmount(
            respManagementFund?.[1] ?? '0',
          ),
          total: utils.format.formatNearAmount(respManagementFund?.[2] ?? '0'),
        },
        isAccRegistered: respAccountRegistered ?? false,
        storageStakingPrice: utils.format.formatNearAmount(
          respStorageStakingPrice?.per_fungible_token_account ?? '0',
        ),
        epochQuantityToTakeDelayedWithdrawal:
          respEpochQuantityToTakeDelayedWithdrawal,
      });
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }, [functionView, initialNear]);

  const getInvestment = useCallback(
    async (amount: string) => {
      const trx = await functionCall({
        methodName: 'instant_withdraw',
        value: amount,
      });

      await accStats();

      return trx?.transaction.hash;
    },
    [accStats, functionCall],
  );

  useEffect(() => {
    (async () => {
      const { walletConnection } = await initialNear();

      if (!walletConnection.isSignedIn()) return;

      const accId = walletConnection.account().accountId;
      const investor: boolean = await functionView('is_investor', accId);

      setConnected(walletConnection.isSignedIn());
      setAccountId(accId);
      setInvestor(investor ?? false);

      await accStats();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNear]);

  const state = useMemo(() => {
    return {
      connected,
      accountId,
      isInvestor,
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
    isInvestor,
    loading,
    balanceNear,
    connectWallet,
    getInvestment,
    statsAccStakeUnstake,
  ]);

  return (
    <AccountContext.Provider value={state}>
      {isInvestor ? (
        <InvestmentsProvider>{children}</InvestmentsProvider>
      ) : (
        <>{children}</>
      )}
    </AccountContext.Provider>
  );
};

export default AccountProvider;

export const useAccount = (): InitialState => useContext(AccountContext);
