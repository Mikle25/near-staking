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

export interface IBalance<T> {
  available: T;
  staked: T;
  stateStaked: T;
  total: T;
}

interface IInitialState {
  accountId: string;
  balance: IBalance<string>;
  connected: boolean;
  disconnect: () => Promise<void>;
  loading: boolean;
  balanceStNear: string;
}

const initialState = {
  connected: false,
  accountId: '',
  balance: {
    available: '0',
    staked: '0',
    stateStaked: '0',
    total: '0',
  },
  loading: false,
  balanceStNear: '0',
};

const WalletContext = createContext({} as IInitialState);

const WalletProvider: FC = ({ children }) => {
  const { initialNear } = useConnection();
  const [balance, setBalance] = useState(initialState.balance);
  const [accountId, setAccountId] = useState(initialState.accountId);
  const [connected, setConnected] = useState(initialState.connected);
  const [loading, setLoading] = useState(initialState.connected);
  const [balanceStNear, setBlanceStNear] = useState(initialState.balanceStNear);

  const disconnect = useCallback(async () => {
    const { walletConnection } = await initialNear();

    walletConnection.signOut();
    setBalance({
      available: '0',
      staked: '0',
      stateStaked: '0',
      total: '0',
    });
    setAccountId('');
    setConnected(walletConnection.isSignedIn());
    setBlanceStNear('0');
  }, [initialNear]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { walletConnection, contract } = await initialNear();

        if (!walletConnection.isSignedIn()) return;

        const acc = walletConnection.account();
        const balance = await acc.getAccountBalance();
        const respBalanceStNear = await contract.get_account_balance?.({
          account_id: acc.accountId,
        });

        setConnected(walletConnection.isSignedIn());
        setAccountId(acc.accountId);
        setBalance(balance);
        setBlanceStNear(respBalanceStNear ?? '0');
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const state = useMemo((): IInitialState => {
    return {
      connected,
      balance,
      accountId,
      disconnect,
      loading,
      balanceStNear,
    };
  }, [connected, balance, accountId, disconnect, loading, balanceStNear]);

  return (
    <WalletContext.Provider value={state}>{children}</WalletContext.Provider>
  );
};

export default WalletProvider;

export const useWallet = (): IInitialState => useContext(WalletContext);
