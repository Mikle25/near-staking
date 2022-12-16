import { utils } from 'near-api-js';
import { useMemo } from 'react';

interface ICalcStoragePriceProps {
  validatorsCoverage: string[] | undefined;
  validator: string;
  depositCoverage: string;
  isCheckedInvestor: boolean;
}

const useCalcStoragePrice = ({
  validator,
  validatorsCoverage,
  depositCoverage,
  isCheckedInvestor,
}: ICalcStoragePriceProps): number => {
  const storagePrice = useMemo(() => {
    if (validatorsCoverage) {
      const checkValidator = validatorsCoverage.find((e) => {
        return e.includes(validator);
      });

      return checkValidator && isCheckedInvestor
        ? Number(utils.format.formatNearAmount(checkValidator[1]) || '0') +
            Number(depositCoverage)
        : Number(depositCoverage);
    }

    return Number(depositCoverage);
  }, [depositCoverage, isCheckedInvestor, validator, validatorsCoverage]);

  return storagePrice;
};

export default useCalcStoragePrice;
