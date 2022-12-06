import {
  createContext,
  FC,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAccount } from './account';
import useContractMethods from '../hooks/useContractMethods';
import { utils } from 'near-api-js';
import { handleError } from '../utils';
import { IInvestorInvestment, IValidators } from '../types/methodsContract';

export type Validators = { accountId: string; balance: string };

interface InitialState {
  allValidators: Validators[];
  totalInvestment: string;
  investmentValidators: Validators[];
}

const InvestmentsContext = createContext({} as InitialState);

const InvestmentsProvider: FC = ({ children }) => {
  const { accountId } = useAccount();
  const { functionView } = useContractMethods();
  const [validators, setValidators] = useState<IValidators[]>([]);
  const [investmentBalance, setInvestmentBalance] = useState<string[]>([]);
  const [totalInvestment, setTotalInvestment] = useState('0');

  useEffect(() => {
    (async () => {
      if (accountId) {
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
            utils.format.formatNearAmount(
              respInvestment?.staked_balance ?? '0',
            ),
          );

          setValidators(respValidators ?? []);
        } catch (e) {
          handleError(e);
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId]);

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
    };
  }, [allValidators, totalInvestment, investmentValidators]);

  return (
    <InvestmentsContext.Provider value={state}>
      {children}
    </InvestmentsContext.Provider>
  );
};

export default InvestmentsProvider;

export const useInvestments = (): InitialState =>
  useContext(InvestmentsContext);
