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
  Near,
  Contract,
} from 'near-api-js';
import nearConfig, { INearConfig } from '../utils/config';
import { EnvConfig } from '../types';
import { ContractNear } from '../contract';

interface IInitialState {
  networkId: string;
  connectWallet: () => Promise<void>;
  initialNear: () => Promise<{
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
  const initialNear = useCallback(async () => {
    const configNear = nearConfig(config.networkChain);
    configNear.keyStore = new keyStores.BrowserLocalStorageKeyStore();

    const near = await connect(configNear);

    setNetworkId(near.connection.networkId);

    const walletConnection = new WalletConnection(near, 'near-app');

    const contract = new Contract(
      walletConnection.account(),
      config.contractId,
      {
        viewMethods: [
          'get_token_account_balance',
          'get_management_fund_amount',
          'get_total_token_supply',
          'is_account_registered',
          'get_storage_staking_price_per_additional_token_account',
          'get_yocto_token_amount_from_yocto_near_amount',
          'get_yocto_near_amount_from_yocto_token_amount',
        ],
        changeMethods: ['deposit', 'withdraw', 'instant_withdraw'],
      },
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
    const { walletConnection } = await initialNear();

    await walletConnection.requestSignIn();
  }, [initialNear]);

  const stateValue = useMemo(() => {
    return {
      initialNear,
      connectWallet,
      networkId,
    };
  }, [networkId, initialNear, connectWallet]);

  return (
    <WalletConnectContext.Provider value={stateValue}>
      {children}
    </WalletConnectContext.Provider>
  );
};

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const useConnection = () => useContext(WalletConnectContext);
