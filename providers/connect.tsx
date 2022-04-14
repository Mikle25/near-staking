import React, {
  createContext,
  FC,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { connect, keyStores, WalletConnection, utils } from 'near-api-js';
import getConfig from './config';

interface IInitialState {
  networkId: string;
  connectWallet: () => Promise<void>;
  sendTokens: (amount: string) => Promise<void>;
  init: Promise<WalletConnection>;
}

const WalletConnectContext = createContext({} as IInitialState);

export const WalletConnectProvider: FC = ({ children }) => {
  const [networkId, setNetworkId] = useState('');
  const config = getConfig(process.env.NODE_ENV || 'testnet');

  const connectProvider = useMemo(async () => {
    return await connect({
      keyStore: new keyStores.BrowserLocalStorageKeyStore(),
      ...config,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const init = useMemo(async () => {
    const near = await connectProvider;

    setNetworkId(near.connection.networkId);

    return new WalletConnection(near, 'my-app');

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connectWallet = useCallback(async () => {
    const i = await init;

    await i.requestSignIn();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendTokens = useCallback(async (amount) => {
    const i = await init;

    const acc = i.account();

    await acc.sendMoney(
      'mikle-test.testnet',
      utils.format.parseNearAmount(amount),
    );

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stateValue = useMemo((): IInitialState => {
    return {
      connectWallet,
      sendTokens,
      init,
      networkId,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [networkId]);

  return (
    <WalletConnectContext.Provider value={stateValue}>
      {children}
    </WalletConnectContext.Provider>
  );
};

export const useConnection = (): IInitialState =>
  useContext(WalletConnectContext);
