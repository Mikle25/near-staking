import React, {
  createContext,
  FC,
  useContext,
  useEffect,
  useMemo,
} from 'react';
import useRequest from '../hooks/useRequest';
import { EnvConfig } from '../types';

type StatsProviderProps = { config: EnvConfig };

interface IObjectKeys {
  [key: string]: string | number;
}

export interface Stats extends IObjectKeys {
  apr: string;
  total_staked: string;
  delegators: number;
  market_cap: string;
  exchange_rate: string;
  tx_coast: string;
  rewards_fee: string;
  price: string;
}

interface InitialStats {
  stats: Stats;
  loading: boolean;
}

const initialState = {
  apr: '0',
  total_staked: '0',
  delegators: 0,
  market_cap: '0',
  exchange_rate: '0',
  tx_coast: '0',
  rewards_fee: '0',
  price: '0',
};

const StatisticContext = createContext({} as InitialStats);

export const StatisticProvider: FC<StatsProviderProps> = ({
  children,
  config,
}) => {
  const { resp, request, loading } = useRequest(config.apiStats);

  useEffect(() => {
    (async () => {
      await request();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = useMemo(() => {
    if (!resp || !Object.keys(resp).length) return initialState;

    return resp;
  }, [resp]);

  const value = useMemo(() => {
    return {
      stats,
      loading,
    };
  }, [loading, stats]);

  return (
    <StatisticContext.Provider value={value}>
      {children}
    </StatisticContext.Provider>
  );
};

export const useStats = (): InitialStats => useContext(StatisticContext);
