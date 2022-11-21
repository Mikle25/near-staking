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
  // Contract,
  keyStores,
  Near,
  WalletConnection,
} from 'near-api-js';
import nearConfig, { INearConfig } from '../utils/config';
import { EnvConfig } from '../types';
// import { ContractNear } from '../contract';

interface IInitialState {
  networkId: string;
  configNear: INearConfig;
  initialNear: () => Promise<{
    near: Near;
    // contract: Partial<ContractNear>;
    walletConnection: WalletConnection;
    contract_id: string;
    // configNear: INearConfig;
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
    // const configNear = nearConfig(config.networkChain);
    const keyStore = new keyStores.BrowserLocalStorageKeyStore();

    const near = await connect({ ...configNear, keyStore });

    setNetworkId(near.connection.networkId);

    const walletConnection = new WalletConnection(near, 'lido-with-Near-app');
    const { accountId } = walletConnection.account();

    // const contract = new Contract(
    //   walletConnection.account(),
    //   config.contractId,
    //   {
    //     viewMethods: [
    //       'get_total_token_supply',
    //       'is_account_registered',
    //       'get_storage_staking_price',
    //       'get_available_for_staking_balance',
    //       'is_investor',
    //       'can_take_delayed_withdrawal',
    //       'get_investor_investment_info',
    //       'get_validator_info_registry',
    //       'get_account_balance',
    //       'get_management_fund',
    //     ],
    //     changeMethods: [
    //       'deposit',
    //       'deposit_on_validator',
    //       'instant_withdraw',
    //       'delayed_withdraw',
    //       'delayed_withdraw_from_validator',
    //       'take_delayed_withdrawal',
    //     ],
    //   },
    // );

    return {
      near,
      // contract,
      walletConnection,
      contract_id: config.contractId,
      // configNear: conf,
      accountId,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stateValue = useMemo(() => {
    return {
      initialNear,
      networkId,
      configNear,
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
