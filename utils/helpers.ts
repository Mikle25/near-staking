import { utils } from 'near-api-js';

const formatYoctoNEARtoNear = (
  value: number,
  pow = -utils.format.NEAR_NOMINATION_EXP,
): string => {
  if (!isFinite(value)) return '0';
  return String(Math.floor(+value * 10 ** pow * 10 ** 5) / 10 ** 5);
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

const numberRounding = (amount: string): string => {
  if (!isFinite(+amount)) return '0';
  return String(
    Math.floor(+utils.format.formatNearAmount(amount) * 10000) / 10000,
  );
};

export {
  formatYoctoNEARtoNear,
  toPercentage,
  formatWithCommas,
  numberRounding,
};
