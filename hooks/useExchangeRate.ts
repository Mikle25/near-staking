import useContract from './useContract';
import { useEffect, useState } from 'react';
import { formatYoctoNEARtoNear } from '../utils/helpers';

const UseExchangeRate = (): { isRate: number } => {
  const { getTokenSupply, getManagementFundAmount } = useContract();
  const [isRate, setRate] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const supply = await getTokenSupply();
        const managmentFoundAmount = await getManagementFundAmount();

        const rate = +managmentFoundAmount / +supply;

        setRate(Number(formatYoctoNEARtoNear(rate)) || 1);
      } catch (e) {
        console.error(e);
        setRate(0);
      }
    })();
  }, [getManagementFundAmount, getTokenSupply]);

  return {
    isRate,
  };
};

export default UseExchangeRate;
