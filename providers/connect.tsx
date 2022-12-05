import React, {
  createContext,
  FC,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { connect, keyStores, Near, WalletConnection } from 'near-api-js';
import nearConfig, { INearConfig } from '../utils/config';
import { EnvConfig } from '../types';

interface IInitialState {
  networkId: string;
  configNear: INearConfig;
  contractId: string;
  initialNear: () => Promise<{
    near: Near;
    walletConnection: WalletConnection;
  }>;
}

export type WalletProviderProps = { config: EnvConfig };

const WalletConnectContext = createContext({} as IInitialState);

export const WalletConnectProvider: FC<WalletProviderProps> = ({
  children,
  config,
}) => {
  const [networkId, setNetworkId] = useState('');
  const configNear = nearConfig(config.networkChain);

  // TODO Initialise near
  const initialNear = useCallback(async () => {
    const keyStore = new keyStores.BrowserLocalStorageKeyStore();

    const near = await connect({ ...configNear, keyStore });

    setNetworkId(near.connection.networkId);

    const walletConnection = new WalletConnection(near, 'lido-with-Near-app');

    return {
      near,
      walletConnection,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stateValue = useMemo(() => {
    return {
      initialNear,
      networkId,
      configNear,
      contractId: config.contractId,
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
