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
import { utils } from 'near-api-js';
import { toPrecision } from '../utils/helpers';

// trx fees NEAR
const RESERVED_FOR_TRX_FEES = 0.05;

interface InitialState {
  accountId: string;
  connected: boolean;
  disconnect: () => Promise<void>;
  loading: boolean;
  balanceStNear: string;
  balanceNear: string;
  isAccountRegistered: boolean;
  storageStakingPrice: string;
}

const initialState = {
  connected: false,
  accountId: '',
  loading: false,
  balanceStNear: '0',
  balanceNear: '0',
  isAccountRegistered: false,
  storageStakingPrice: '0',
};

const AccountContext = createContext({} as InitialState);

const AccountProvider: FC = ({ children }) => {
  const { initialNear } = useConnection();
  const [accountId, setAccountId] = useState(initialState.accountId);
  const [connected, setConnected] = useState(initialState.connected);
  const [loading, setLoading] = useState(initialState.connected);
  const [balanceStNear, setBalanceStNear] = useState(
    initialState.balanceStNear,
  );
  const [balanceNear, setBalanceNear] = useState(initialState.balanceNear);
  const [isAccountRegistered, setAccountRegister] = useState(
    initialState.isAccountRegistered,
  );
  const [storageStakingPrice, setStorageStakingPrice] = useState(
    initialState.storageStakingPrice,
  );
  const { getTokenAccountBalance, getAccountRegister, getStorageStakingPrice } =
    useContract();

  const disconnect = useCallback(async () => {
    const { walletConnection } = await initialNear();

    walletConnection.signOut();

    setAccountId('');
    setConnected(walletConnection.isSignedIn());
    setBalanceStNear('0');
    setBalanceNear('0');
    setAccountRegister(false);
    setStorageStakingPrice('0');
  }, [initialNear]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { walletConnection } = await initialNear();

        if (!walletConnection.isSignedIn()) return;

        const acc = walletConnection.account();
        const respBalance = await acc.getAccountBalance();
        const respBalanceStNear = await getTokenAccountBalance(acc.accountId);
        const respAccountRegistered = await getAccountRegister(acc.accountId);
        const respStorageStakingPrice = await getStorageStakingPrice();

        const availableNearBalance = String(
          toPrecision(
            +utils.format.formatNearAmount(respBalance.total) -
              +utils.format.formatNearAmount(respBalance.stateStaked) -
              RESERVED_FOR_TRX_FEES,
          ),
        );

        setConnected(walletConnection.isSignedIn());
        setAccountId(acc.accountId);
        setBalanceNear(availableNearBalance);
        setBalanceStNear(respBalanceStNear ?? '0');
        setAccountRegister(respAccountRegistered ?? false);
        setStorageStakingPrice(
          utils.format.formatNearAmount(respStorageStakingPrice ?? '0', 4) ??
            '0',
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNear]);

  const state = useMemo(() => {
    return {
      connected,
      accountId,
      disconnect,
      loading,
      balanceStNear,
      balanceNear,
      isAccountRegistered,
      storageStakingPrice,
    };
  }, [
    connected,
    accountId,
    disconnect,
    loading,
    balanceStNear,
    balanceNear,
    isAccountRegistered,
    storageStakingPrice,
  ]);

  return (
    <AccountContext.Provider value={state}>{children}</AccountContext.Provider>
  );
};

export default AccountProvider;

export const useAccount = (): InitialState => useContext(AccountContext);
