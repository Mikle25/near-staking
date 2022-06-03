import React, {
  createContext,
  FC,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import {
  connect,
  keyStores,
  WalletConnection,
  Contract,
  Near,
} from 'near-api-js';
import nearConfig, { INearConfig } from './config';
import { EnvConfig } from '../types';
import { methodOptions } from './contractOptions';
import { ContractNear } from '../contract';

interface IInitialState {
  networkId: string;
  connectWallet: () => Promise<void>;
  initialNear: Promise<{
    near: Near;
    contract: Partial<ContractNear>;
    walletConnection: WalletConnection;
    contract_id: string;
    configNear: INearConfig;
  }>;
}

export type WalletProviderProps = { config: EnvConfig };

const WalletConnectContext = createContext({} as IInitialState);

export const WalletConnectProvider: FC<WalletProviderProps> = ({
  children,
  config,
}) => {
  const [networkId, setNetworkId] = useState('');

  // TODO Initialise near
  const initialNear = useMemo(async () => {
    const configNear = nearConfig(config.networkChain);
    configNear.keyStore = new keyStores.BrowserLocalStorageKeyStore();

    const near = await connect(configNear);

    setNetworkId(near.connection.networkId);

    const walletConnection = new WalletConnection(near, 'near-app');

    const contract = new Contract(
      walletConnection.account(),
      config.contractId,
      methodOptions,
    );

    return {
      near,
      contract,
      walletConnection,
      contract_id: config.contractId,
      configNear,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const connectWallet = useCallback(async () => {
    const { walletConnection } = await initialNear;

    await walletConnection.requestSignIn();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stateValue = useMemo((): IInitialState => {
    return {
      initialNear,
      connectWallet,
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
