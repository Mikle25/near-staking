import useContractMethods from './useContractMethods';
import { useEffect, useState } from 'react';
import { IFullStats } from '../types/methodsContract';
import { handleError } from 'utils';
import { utils } from 'near-api-js';

const UseExchangeRate = (): { isRate: number } => {
  const { functionView } = useContractMethods();
  const [isRate, setRate] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const fullInfo: IFullStats = await functionView('get_full');

        if (fullInfo) {
          const rate =
            Number(utils.format.formatNearAmount(fullInfo.total_token_supply)) /
            Number(utils.format.formatNearAmount(fullInfo.fund.common_balance));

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
