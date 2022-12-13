import { utils } from 'near-api-js';
import { RESERVED_FOR_CONTRACT, RESERVED_FOR_TRX_FEES } from './constants';

const formatDecimals = (amount: number | string): number => {
  const value = Number(amount);
  if (!isFinite(value) || value <= 0) return 0;

  return Math.round(value * 10 ** 5) / 10 ** 5;
};

const toPercentage = (value = '0'): string => {
  if (!value) return '0 %';

  return `${value} %`;
};

const formatWithCommas = (x: string | number): string =>
  Number(x)
    .toFixed(2)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const availableBalance = ({
  total,
  staked,
}: {
  total: string;
  staked: string;
}): string => {
  const balance = String(
    +utils.format.formatNearAmount(total) -
      +utils.format.formatNearAmount(staked) -
      +utils.format.formatNearAmount(RESERVED_FOR_TRX_FEES) -
      +utils.format.formatNearAmount(RESERVED_FOR_CONTRACT),
  );

  return +balance <= 0 ? '0' : balance;
};

// const numberRounding = (amount: string): string => {
//   if (!isFinite(+amount)) return '0';
//   return String(
//     Math.floor(+utils.format.formatNearAmount(amount) * 10000) / 10000,
//   );
// };

export { toPercentage, formatWithCommas, formatDecimals, availableBalance };
