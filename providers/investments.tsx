import {
  createContext,
  FC,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAccount } from './account';
import useContract from '../hooks/useContract';
import { utils } from 'near-api-js';

export type Validators = {
  account_id: string;
  classic_staked_balance?: string;
  investment_staked_balance?: string;
  last_stake_increasing_epoch_height?: null;
  last_update_info_epoch_height?: number;
};

interface InitialState {
  validators: Validators[];
  // investmentBalance: string[];
  totalInvestment: string;
  isInvestmentsBalance: Array<{ account_id: string; balance: string }>;
}

const InvestmentsContext = createContext({} as InitialState);

const InvestmentsProvider: FC = ({ children }) => {
  const { accountId } = useAccount();
  const { functionView } = useContract();
  const [validators, setValidators] = useState<Validators[]>([]);
  const [investmentBalance, setInvestmentBalance] = useState<string[]>([]);
  const [totalInvestment, setTotalInvestment] = useState('0');

  useEffect(() => {
    (async () => {
      if (accountId) {
        const respValidators: Array<{
          account_id: string;
          classic_staked_balance: string;
          investment_staked_balance: string;
          last_stake_increasing_epoch_height: null;
          last_update_info_epoch_height: number;
        }> = await functionView('get_validator_info_registry');

        const respInvestment: {
          distribution_registry: string[];
          staked_balance: string;
        } = await functionView('get_investor_investment_info', accountId);

        setInvestmentBalance(respInvestment?.distribution_registry ?? []);

        setTotalInvestment(
          utils.format.formatNearAmount(respInvestment?.staked_balance ?? '0'),
        );

        setValidators(respValidators ?? []);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId]);

  const isInvestmentsBalance = useMemo(() => {
    return investmentBalance.map((e) => ({
      account_id: e[0],
      balance: utils.format.formatNearAmount(e[1]),
    }));
  }, [investmentBalance]);

  const state = useMemo(() => {
    return {
      validators,
      // investmentBalance,
      totalInvestment,
      isInvestmentsBalance,
    };
  }, [
    validators,
    // investmentBalance,
    totalInvestment,
    isInvestmentsBalance,
  ]);

  return (
    <InvestmentsContext.Provider value={state}>
      {children}
    </InvestmentsContext.Provider>
  );
};

export default InvestmentsProvider;

export const useInvestments = (): InitialState =>
  useContext(InvestmentsContext);
