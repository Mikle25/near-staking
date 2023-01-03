import useContractMethods from './useContractMethods';
import { useEffect, useState } from 'react';
import { IFullStats } from '../types/methodsContract';
import { handleError } from 'utils';
import { utils } from 'near-api-js';

interface AccStorageInfo {
  accStoragePrice: string;
  instantPercent: number;
}

interface IExchangeRate {
  isRate: number;
  accStorageInfo: AccStorageInfo;
}

const UseExchangeRate = (typeForm: string): IExchangeRate => {
  const { functionView } = useContractMethods();
  const [isRate, setRate] = useState(1);
  const [accStorageInfo, setAccStorageInfo] = useState<AccStorageInfo>({
    accStoragePrice: '0',
    instantPercent: 0,
  });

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
          setAccStorageInfo({
            accStoragePrice: utils.format.formatNearAmount(
              fullInfo.storage_staking_price.per_fungible_token_account,
            ),
            instantPercent:
              fullInfo.fee_registry_light.instant_withdraw_fee.numerator /
              fullInfo.fee_registry_light.instant_withdraw_fee.denominator,
          });
        }
      } catch (e) {
        handleError(e);
      }
    })();
  }, [functionView, typeForm]);

  return {
    isRate,
    accStorageInfo,
  };
};

export default UseExchangeRate;
