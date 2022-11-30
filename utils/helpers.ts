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

// const numberRounding = (amount: string): string => {
//   if (!isFinite(+amount)) return '0';
//   return String(
//     Math.floor(+utils.format.formatNearAmount(amount) * 10000) / 10000,
//   );
// };

// const calcTime = (epoch: number) => {
//   if (epoch === 0) return;
//   // one epoch ~ 14 hour = 50400ms;
//   const epochTime = 14;
//   const currentTime = moment().unix();
//   const timeEpoch = epoch * epochTime;
//   const endDate = Math.floor((epoch * epochTime) / 24);
//   const deadline = moment().add('days', endDate).endOf('day').unix();
//
//   const diff = deadline - currentTime;
//   const days = diff > 0 ? Math.floor(diff / 60 / 60 / 24) : 0;
//   const hours = diff > 0 ? Math.floor(diff / 60 / 60) % 24 : 0;
//   const minutes = diff > 0 ? Math.floor(diff / 60) % 60 : 0;
//   const seconds = diff > 0 ? Math.floor(diff) % 60 : 0;
//
//   console.log(days, hours, minutes, seconds);
//
//   // console.log(moment().add('days', endDate).format('DD MM YYYY HH:mm:ss'));
//
//   return moment().add('days', endDate).format('lll');
// };

export {
  formatYoctoNEARtoNear,
  toPercentage,
  formatWithCommas,
  // numberRounding,
};
