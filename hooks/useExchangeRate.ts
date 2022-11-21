import useContract from './useContract';
import { useEffect, useState } from 'react';
// import { formatYoctoNEARtoNear } from '../utils/helpers';

const UseExchangeRate = (): { isRate: number } => {
  const { functionView } = useContract();
  const [isRate, setRate] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const supply = await functionView('get_total_token_supply');
        const respManagementFund: string[] = await functionView(
          'get_management_fund',
        );

        if (respManagementFund) {
          const rate = Number(respManagementFund[2]) / Number(supply);

          // setRate(Number(formatYoctoNEARtoNear(rate)));
          setRate(isFinite(rate) ? rate : 1);
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, [functionView]);

  return {
    isRate,
  };
};

export default UseExchangeRate;
