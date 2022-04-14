import {
  createContext,
  FC,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useConnection } from './connect';
// import { Contract } from 'near-api-js';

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
};

const WalletContext = createContext({} as IInitialState);

const WalletProvider: FC = ({ children }) => {
  const { init } = useConnection();
  const [balance, setBalance] = useState(initialState.balance);
  const [accountId, setAccountId] = useState(initialState.accountId);
  const [connected, setConnected] = useState(initialState.connected);

  const disconnect = async () => {
    const i = await init;

    i.signOut();
    setBalance({
      available: '0',
      staked: '0',
      stateStaked: '0',
      total: '0',
    });
    setAccountId('');
    setConnected(i.isSignedIn());
  };

  useEffect(() => {
    (async () => {
      const i = await init;

      if (!i.isSignedIn()) return;

      const acc = i.account();
      const balance = acc.getAccountBalance();
      const b = await balance;

      setConnected(i.isSignedIn());
      setAccountId(acc.accountId);
      setBalance(b);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const state = useMemo((): IInitialState => {
    return {
      connected,
      balance,
      accountId,
      disconnect,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connected, balance, accountId]);

  // // TODO Contract
  // const initContract = async () => {
  //   const i = await init;
  //   const contract = await new Contract(i.account(), 'zda.testnet', {
  //     viewMethods: ['get_num'],
  //     changeMethods: ['increment', 'decrement'],
  //   });
  //   // await contract?.decrement();
  //   console.log(await contract?.get_num());
  //
  //   return contract;
  // };
  //
  // initContract();

  return (
    <WalletContext.Provider value={state}>{children}</WalletContext.Provider>
  );
};

export default WalletProvider;

export const useWallet = (): IInitialState => useContext(WalletContext);
