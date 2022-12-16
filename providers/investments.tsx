import {
  createContext,
  FC,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAccount } from './account';
import useContractMethods from '../hooks/useContractMethods';
import { handleError } from '../utils';
import { IInvestorInvestment, IValidators } from '../types/methodsContract';
import { utils } from 'near-api-js';

export type Validators = { accountId: string; balance: string };

interface InitialState {
  allValidators: Validators[];
  totalInvestment: string;
  investmentValidators: Validators[];
  statsInvestor: () => void;
}

const InvestmentsContext = createContext({} as InitialState);

const InvestmentsProvider: FC = ({ children }) => {
  const { accountId } = useAccount();
  const { functionView } = useContractMethods();
  const [validators, setValidators] = useState<IValidators[]>([]);
  const [investmentBalance, setInvestmentBalance] = useState<string[]>([]);
  const [totalInvestment, setTotalInvestment] = useState('0');

  const statsInvestor = useCallback(async () => {
    try {
      const respValidators: IValidators[] = await functionView(
        'get_validator_registry',
      );

      const respInvestment: IInvestorInvestment = await functionView(
        'get_investor_investment',
        accountId,
      );

      setInvestmentBalance(respInvestment?.distribution_registry ?? []);

      setTotalInvestment(
        utils.format.formatNearAmount(respInvestment?.staked_balance),
      );

      setValidators(respValidators ?? []);
    } catch (e) {
      handleError(e);
    }
  }, [accountId, functionView]);

  useEffect(() => {
    if (accountId) {
      statsInvestor();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId, statsInvestor]);

  const allValidators = useMemo(() => {
    if (!validators.length) return [];
    return validators.map((e) => {
      return {
        accountId: e.account_id,
        balance: e.investment_staked_balance,
      };
    });
  }, [validators]);

  const investmentValidators = useMemo(() => {
    if (!investmentBalance.length) return [];
    return investmentBalance.map((e) => ({
      accountId: e[0],
      balance: utils.format.formatNearAmount(e[1]),
    }));
  }, [investmentBalance]);

  const state = useMemo(() => {
    return {
      allValidators,
      totalInvestment,
      investmentValidators,
      statsInvestor,
    };
  }, [allValidators, totalInvestment, investmentValidators, statsInvestor]);

  return (
    <InvestmentsContext.Provider value={state}>
      {children}
    </InvestmentsContext.Provider>
  );
};

export default InvestmentsProvider;

export const useInvestments = (): InitialState =>
  useContext(InvestmentsContext);
