import useContractMethods from './useContractMethods';
import { useEffect, useState } from 'react';
import { IFund } from '../types/methodsContract';
import { handleError } from 'utils';
import { utils } from 'near-api-js';

const UseExchangeRate = (): { isRate: number } => {
  const { functionView } = useContractMethods();
  const [isRate, setRate] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const supply: string = await functionView('get_total_token_supply');
        const respFund: IFund = await functionView('get_fund');

        if (respFund) {
          const rate =
            Number(utils.format.formatNearAmount(supply)) /
            Number(utils.format.formatNearAmount(respFund.common_balance));

          setRate(isFinite(rate) ? rate : 1);
        }
      } catch (e) {
        handleError(e);
      }
    })();
  }, [functionView]);

  return {
    isRate,
  };
};

export default UseExchangeRate;
