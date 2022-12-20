import { utils } from 'near-api-js';
import { useMemo } from 'react';

interface ICalcStoragePriceProps {
  validatorsCoverage: string[] | undefined;
  validator: string;
  covarage: string;
  isCheckedInvestor: boolean;
  typeForm?: string;
}

const useCalcStoragePrice = ({
  validator,
  validatorsCoverage,
  covarage,
  isCheckedInvestor,
}: ICalcStoragePriceProps): number => {
  const storagePrice = useMemo(() => {
    if (validatorsCoverage) {
      const checkValidator = validatorsCoverage.find((e) => {
        return e.includes(validator);
      });

      return checkValidator && isCheckedInvestor
        ? Number(utils.format.formatNearAmount(checkValidator[1]) || '0') +
            Number(covarage)
        : Number(covarage);
    }

    return Number(covarage);
  }, [covarage, isCheckedInvestor, validator, validatorsCoverage]);

  return storagePrice;
};

export default useCalcStoragePrice;
