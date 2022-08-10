import { utils } from 'near-api-js';

const toPrecision = (value: number | string): number =>
  Math.floor(+value * 10 ** 4) / 10 ** 4;

// const formatYoctoNEARtoNear = (value = '0'): string => {
//   if (!isFinite(+value)) return '0';
//
//   return String(toPrecision(utils.format.formatNearAmount(value)));
// };
//
// const formatNearToYoctoNEAR = (value = '0'): string | null => {
//   if (!isFinite(+value)) return '0';
//   return utils.format.parseNearAmount(value);
// };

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
  // formatNearToYoctoNEAR,
  // formatYoctoNEARtoNear,
  toPrecision,
  toPercentage,
  formatWithCommas,
  numberRounding,
};
