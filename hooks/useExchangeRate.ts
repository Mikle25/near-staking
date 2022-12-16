import useContractMethods from './useContractMethods';
import { useEffect, useState } from 'react';
import { IFullStats } from '../types/methodsContract';
import { handleError } from 'utils';
import { utils } from 'near-api-js';

const UseExchangeRate = (typeForm: string): { isRate: number } => {
  const { functionView } = useContractMethods();
  const [isRate, setRate] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const fullInfo: IFullStats = await functionView('get_full');

        if (fullInfo) {
          const rate =
            typeForm === 'stake'
              ? Number(
                  utils.format.formatNearAmount(fullInfo.total_token_supply),
                ) /
                Number(
                  utils.format.formatNearAmount(fullInfo.fund.common_balance),
                )
              : Number(
                  utils.format.formatNearAmount(fullInfo.fund.common_balance),
                ) /
                Number(
                  utils.format.formatNearAmount(fullInfo.total_token_supply),
                );

          setRate(isFinite(rate) && rate > 0 ? rate : 1);
        }
      } catch (e) {
        handleError(e);
      }
    })();
  }, [functionView, typeForm]);

  return {
    isRate,
  };
};

export default UseExchangeRate;
